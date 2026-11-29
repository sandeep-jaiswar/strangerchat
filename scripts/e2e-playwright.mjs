#!/usr/bin/env node
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { inspect } from "node:util";
import { chromium } from "playwright";

const requireWeb = createRequire(new URL("../apps/web/package.json", import.meta.url));
const requireDb = createRequire(new URL("../packages/db/package.json", import.meta.url));
const requireChat = createRequire(new URL("../packages/chat-server/package.json", import.meta.url));
const { encode } = requireWeb("next-auth/jwt");
const { Pool } = requireDb("pg");
const Redis = requireChat("ioredis");

const BASE_URL = process.env.E2E_BASE_URL || "http://localhost:3000";
const NEXTAUTH_SECRET = process.env.NEXTAUTH_SECRET;
const DATABASE_URL = process.env.DATABASE_URL;
const REDIS_URL = process.env.REDIS_URL || "redis://localhost:6379";

if (!NEXTAUTH_SECRET) {
  throw new Error("NEXTAUTH_SECRET must be set (run with --env-file-if-exists=apps/web/.env.local)");
}

const ALICE = {
  sub: "e2e-alice-user",
  name: "Alice Test",
  email: "alice-e2e@example.com",
};
const BOB = {
  sub: "e2e-bob-user",
  name: "Bob Test",
  email: "bob-e2e@example.com",
};

async function cleanupTestData() {
  if (DATABASE_URL) {
    const pool = new Pool({ connectionString: DATABASE_URL });
    try {
      await pool.query("DELETE FROM users WHERE id IN ($1, $2)", [ALICE.sub, BOB.sub]);
    } catch (err) {
      if (err?.code !== "42P01") throw err;
    } finally {
      await pool.end();
    }
  }
  const redis = new Redis(REDIS_URL);
  await redis.del(`sc:blocked:${ALICE.sub}`, `sc:blocked:${BOB.sub}`);
  await redis.quit();
}

async function createAuthedContext(browser, user, viewport = { width: 1280, height: 860 }) {
  const token = await encode({
    token: { sub: user.sub, name: user.name, email: user.email },
    secret: NEXTAUTH_SECRET,
  });
  const context = await browser.newContext({ viewport });
  await context.addInitScript(() => localStorage.setItem("sc_ad_consent_v1", "denied"));
  context.setDefaultTimeout(60000);
  context.setDefaultNavigationTimeout(60000);
  const url = new URL(BASE_URL);
  await context.addCookies([
    {
      name: "next-auth.session-token",
      value: token,
      domain: url.hostname,
      path: "/",
      httpOnly: true,
      sameSite: "Lax",
    },
  ]);
  return context;
}

async function clickMove(page, from, to) {
  await page.locator(`[data-square="${from}"]`).click();
  await page.locator(`[data-square="${to}"]`).click();
}

async function main() {
  await cleanupTestData();

  const launchOptions = existsSync("/usr/bin/google-chrome")
    ? { headless: true, executablePath: "/usr/bin/google-chrome" }
    : { headless: true };
  const browserA = await chromium.launch(launchOptions);
  const browserB = await chromium.launch(launchOptions);
  const errors = [];

  try {
    console.log("1. Checking public pages, anonymous puzzles, and the sign-in return path...");
    const publicCtx = await browserA.newContext({ viewport: { width: 1280, height: 860 } });
    publicCtx.setDefaultTimeout(60000);
    publicCtx.setDefaultNavigationTimeout(60000);
    const publicPage = await publicCtx.newPage();
    publicPage.on("pageerror", (err) => errors.push(`public pageerror: ${err.message}`));

    await publicPage.goto(`${BASE_URL}/`, { waitUntil: "domcontentloaded" });
    await publicPage.getByRole("heading", { level: 1 }).waitFor();
    await publicPage.getByRole("link", { name: "Play chess", exact: true }).click();
    await publicPage.getByRole("button", { name: "Play the computer" }).click();
    await publicPage.getByText("Unrated Bot Practice").waitFor();
    await publicPage.getByRole("button", { name: "Back to Lobby" }).click();
    await publicPage.getByRole("button", { name: "Play online" }).click();
    await publicPage.getByRole("button", { name: "Continue with Google" }).waitFor();
    assert.equal(new URL(publicPage.url()).searchParams.get("callbackUrl"), "/play?time=rapid_10_0");

    for (const [source, target] of [
      ["/chat", "/play"],
      ["/chat?invite=abcdefgh", "/play?invite=abcdefgh"],
      ["/chat?invite=bad", "/play"],
      ["/omegle-alternative", "/play"],
      ["/make-friends-online", "/play"],
    ]) {
      const res = await publicPage.request.get(`${BASE_URL}${source}`, {
        maxRedirects: 0,
      });
      assert.equal(res.status(), 308, source);
      assert.equal(res.headers().location, target);
    }
    const sitemap = await publicPage.request.get(`${BASE_URL}/sitemap.xml`);
    const routes = await sitemap.text();
    for (const route of ["/play", "/puzzles", "/leaderboard"]) {
      assert.ok(routes.includes(`${route}</loc>`), `Sitemap includes ${route}`);
    }
    assert.doesNotMatch(routes, /omegle-alternative|make-friends-online/);

    const inviteGate = await publicPage.request.get(`${BASE_URL}/play?invite=abcdefgh`, { maxRedirects: 0 });
    assert.equal(inviteGate.status(), 307);
    assert.equal(inviteGate.headers().location, "/login?callbackUrl=%2Fplay%3Finvite%3Dabcdefgh");

    await Promise.all([
      publicPage.waitForResponse((res) => new URL(res.url()).pathname === "/api/puzzles"),
      publicPage.goto(`${BASE_URL}/puzzles`, { waitUntil: "domcontentloaded" }),
    ]);
    await publicPage.getByRole("button", { name: /Back-Rank Weakness/ }).click();
    await clickMove(publicPage, "a1", "a8");
    await publicPage.getByText("Solved! (Ra8#)").waitFor({ timeout: 5000 });

    for (const path of ["/play", "/leaderboard", "/ads.txt", "/indexnow.txt", "/sitemap.xml"]) {
      const res = await publicPage.request.get(`${BASE_URL}${path}`, { timeout: 60000 });
      assert.equal(res.status(), 200, `${path} must return 200`);
    }
    await publicCtx.close();

    console.log("2. Opening 2 authenticated Playwright browser instances (Alice & Bob)...");
    const ctxA = await createAuthedContext(browserA, ALICE);
    const ctxB = await createAuthedContext(browserB, BOB, { width: 390, height: 844 });
    const pageA = await ctxA.newPage();
    const pageB = await ctxB.newPage();
    let liveSocket;
    await pageA.routeWebSocket("**/api/ws?*", (socket) => {
      liveSocket = socket;
      socket.connectToServer();
    });
    pageA.on("pageerror", (err) => {
      const text = inspect(err);
      if (text.includes("googlesyndication") || text.includes("TagError")) return;
      errors.push(`Alice pageerror: ${text}`);
    });
    pageB.on("pageerror", (err) => {
      const text = inspect(err);
      if (text.includes("googlesyndication") || text.includes("TagError")) return;
      errors.push(`Bob pageerror: ${text}`);
    });

    await Promise.all([
      pageA.goto(`${BASE_URL}/play`, { waitUntil: "domcontentloaded" }),
      pageB.goto(`${BASE_URL}/play`, { waitUntil: "domcontentloaded" }),
    ]);

    for (const page of [pageA, pageB]) {
      await page.getByRole("heading", { name: "Play chess" }).waitFor();
      await page.getByRole("button", { name: "Challenge a friend" }).waitFor();
      await page.getByRole("button", { name: "Play the computer" }).waitFor();
      assert.equal(await page.getByRole("group", { name: "Time control" })
        .getByRole("button", { pressed: true }).count(), 1);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        "The lobby must fit its viewport");
    }

    console.log("3. Checking cancellation and Stockfish fallback before matching...");
    await pageA.getByRole("button", { name: "Play online" }).click();
    await pageA.getByRole("button", { name: "Cancel search" }).click();
    await pageA.getByRole("heading", { name: "Play chess" }).waitFor();
    await pageA.getByRole("button", { name: "Play online" }).click();
    const fallback = pageA.getByText("Quiet queue? Play Stockfish Bot now (Unrated)").locator("..").locator("..");
    await fallback.getByRole("button").first().click();
    await pageA.getByText("Unrated Bot Practice").waitFor();
    await clickMove(pageA, "e2", "e4");
    await pageA.getByText("Your move", { exact: true }).waitFor();
    await pageA.getByRole("button", { name: "Back to Lobby" }).click();

    await Promise.all([pageA, pageB].map((page) =>
      page.getByRole("button", { name: "Play online" }).click(),
    ));
    await Promise.all([pageA, pageB].map((page) =>
      page.getByRole("region", { name: "Chess board" }).waitFor(),
    ));

    assert.ok(liveSocket, "The live game must use a WebSocket");
    await liveSocket.close({ code: 1012, reason: "Test reconnect" });
    await pageA.getByRole("banner").getByText(/\d+ online/).waitFor();
    await pageA.getByRole("region", { name: "Chess board" }).waitFor();

    const inputA = pageA.getByRole("textbox", { name: "Message" });
    await inputA.fill("hi from alice");
    await pageB.getByText("Typing…").waitFor({ timeout: 5000 });
    await inputA.press("Enter");
    await pageB.getByText("hi from alice").waitFor({ timeout: 5000 });

    const inputB = pageB.getByRole("textbox", { name: "Message" });
    await inputB.fill("what the fuck is going on");
    await inputB.press("Enter");
    await pageA.getByText(/what the .+ is going on/).waitFor({ timeout: 5000 });
    const bodyTextA = await pageA.getByRole("list", { name: "Game chat messages" }).textContent();
    assert.ok(!bodyTextA?.includes("fuck"), "Profanity must be censored by obscenity");

    console.log("4. Playing Fool's Mate to checkmate...");
    const firstSquare = await pageA.getByRole("region", { name: "Chess board" })
      .locator("[data-square]").first().getAttribute("data-square");
    const aliceIsWhite = firstSquare === "a8";
    const whitePage = aliceIsWhite ? pageA : pageB;
    const blackPage = aliceIsWhite ? pageB : pageA;

    await whitePage.getByText(/First move:/).waitFor({ timeout: 5000 });
    await clickMove(whitePage, "f2", "f3");

    await blackPage.getByText(/First move:/).waitFor({ timeout: 5000 });
    await clickMove(blackPage, "e7", "e5");

    await whitePage.getByText("Your move").waitFor({ timeout: 5000 });
    await clickMove(whitePage, "g2", "g4");

    await blackPage.getByText("Your move").waitFor({ timeout: 5000 });
    await clickMove(blackPage, "d8", "h4");
    await pageA.getByRole("list", { name: "Move notation" }).getByText("Qh4#").waitFor();
    const mobileMoves = pageB.getByText(/^Moves \d+$/);
    await mobileMoves.click();
    await pageB.getByRole("list", { name: "Move notation" }).getByText("Qh4#").waitFor();
    await mobileMoves.click();

    await Promise.all([
      blackPage.getByText("You won by checkmate").first().waitFor({ timeout: 10000 }),
      whitePage.getByText("You lost by checkmate").first().waitFor({ timeout: 10000 }),
    ]);

    console.log("5. Verifying Postgres Elo update + mutual Add Friend + persistent DM...");
    await blackPage.getByRole("banner").getByRole("button", { name: /Friends/i }).click();
    await blackPage.getByText(/Chess: 1W · 0L · 0D/).waitFor({ timeout: 10000 });
    await blackPage.getByText(/1216$/).last().waitFor({ timeout: 5000 });
    const replay = await blackPage.getByRole("link").filter({ hasText: / vs / }).first().getAttribute("href");
    assert.match(replay, /^\/game\//);
    const anonymousReplay = await browserA.newContext();
    try {
      const page = await anonymousReplay.newPage();
      await page.goto(new URL(replay, BASE_URL).href);
      await page.getByText("Public Chess Replay").waitFor();
    } finally {
      await anonymousReplay.close();
    }
    await blackPage.getByRole("button", { name: "Close drawer" }).click();

    await pageA.getByRole("button", { name: "Add friend" }).click();
    await pageB.getByRole("button", { name: "Accept friend" }).waitFor({ timeout: 5000 });
    await pageB.getByRole("button", { name: "Accept friend" }).click();

    await Promise.all([
      pageA.getByText(/are now friends!/).waitFor({ timeout: 10000 }),
      pageB.getByText(/are now friends!/).waitFor({ timeout: 10000 }),
    ]);

    await pageA.getByRole("banner").getByRole("button", { name: /Friends/i }).click();
    await pageA.getByRole("button", { name: /^Message / }).first().click();
    const dmInput = pageA.locator('textarea[placeholder^="Message "]');
    await dmInput.fill("GG! Let us play again later");
    await dmInput.press("Enter");
    await pageA.getByText("GG! Let us play again later").waitFor({ timeout: 5000 });
    await pageA.getByRole("button", { name: "Close drawer" }).click();

    await pageB.getByRole("banner").getByRole("button", { name: /Friends/i }).click();
    await pageB.getByRole("button", { name: /^Message / }).first().click();
    await pageB.getByText("GG! Let us play again later").waitFor({ timeout: 10000 });
    await pageB.getByRole("button", { name: "Close drawer" }).click();

    await Promise.all([pageA.reload(), pageB.reload()]);
    await pageA.getByRole("button", { name: "Challenge a friend" }).click();
    const challenge = await pageA.getByRole("textbox", { name: "Invite URL" }).inputValue();
    await pageB.goto(challenge);
    await Promise.all([pageA, pageB].map((page) =>
      page.getByRole("region", { name: "Chess board" }).waitFor(),
    ));

    console.log("6. Verifying Block & Skip prevents re-matching...");
    await pageA.getByRole("button", { name: "Safety options" }).click();
    await pageA.getByRole("menuitem", { name: "Block & skip stranger" }).click();
    await Promise.all([
      pageA.getByText("User blocked. You won't be matched again.").first().waitFor({ timeout: 5000 }),
      pageB.getByText("Stranger has left the chat.").waitFor({ timeout: 5000 }),
    ]);

    await pageA.getByRole("button", { name: "Find a new opponent" }).click();
    await pageB.getByRole("button", { name: "Find a new opponent" }).click();
    await Promise.all([
      pageA.getByRole("heading", { name: /Looking for a .* chess partner/ }).waitFor({ timeout: 5000 }),
      pageB.getByRole("heading", { name: /Looking for a .* chess partner/ }).waitFor({ timeout: 5000 }),
    ]);
    await pageA.waitForTimeout(1500);
    assert.equal(await pageA.getByRole("heading", { name: /Looking for a .* chess partner/ }).isVisible(), true, "Blocked users must stay separate");
    assert.equal(await pageB.getByRole("heading", { name: /Looking for a .* chess partner/ }).isVisible(), true, "Blocked users must stay separate");

    assert.deepEqual(errors, [], `Unexpected browser errors: ${errors.join("; ")}`);
    console.log("ALL E2E FLOWS PASSED WITH 2 PLAYWRIGHT INSTANCES!");
  } finally {
    await browserA.close();
    await browserB.close();
    await cleanupTestData();
  }
}

main().catch((err) => {
  console.error("E2E FAILED:", err);
  process.exit(1);
});
