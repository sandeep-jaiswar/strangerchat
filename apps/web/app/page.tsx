import type { Metadata } from "next";
import Link from "next/link";
import { HomeChessWorkspace } from "@/components/chess/home-chess-workspace";
import { GUIDES, guidePath } from "@/lib/guides";
import { SITE_DESCRIPTION, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  path: "/",
  description: SITE_DESCRIPTION,
});

export default function HomePage() {
  return (
    <main className="club-main">
      <header className="club-intro">
        <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-primary uppercase">
          <span className="size-2 rotate-45 border border-current" aria-hidden="true" />
          The chess club
        </p>
        <h1>
          Your move<span className="text-primary">.</span>
        </h1>
        <p className="text-base text-muted-foreground">
          Play a game, sharpen your tactics, and find your rhythm.
        </p>
      </header>
      <HomeChessWorkspace />

      <section
        aria-labelledby="home-about"
        className="mt-16 grid gap-10 leading-relaxed text-muted-foreground md:grid-cols-2 [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-2 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-foreground [&_h3]:font-semibold [&_h3]:text-foreground"
      >
        <div className="space-y-4">
          <h2 id="home-about">Free online chess, no download</h2>
          <p>
            Funstranger is a free chess site that runs in your browser. The
            board above plays against Stockfish, one of the strongest chess
            engines in the world, running right on your device. Pick a time
            control, make your first move, and the game starts. You don&apos;t
            need an account to practise.
          </p>
          <p>
            When you want a human opponent, the{" "}
            <Link href="/play">play lobby</Link> pairs you with another player
            for a rated game at Bullet, Blitz or Rapid speed, or gives you a
            private link to send to a friend. Sign in with Google to keep a
            rating, a friends list and a history of your games, and review any
            finished game move by move with Stockfish to see where it turned.
          </p>
          <h3>Train a little every day</h3>
          <p>
            The <Link href="/puzzles">puzzle trainer</Link> gives you short
            tactical problems to solve, and a streak that grows each day you
            come back. A few puzzles a day is one of the quickest ways to stop
            missing forks and pins in your own games.
          </p>
        </div>
        <div className="space-y-4">
          <h2>Learn chess, step by step</h2>
          <p>
            Our free guides take you from the rules to winning endgames. Read
            one, then try it out on the board.
          </p>
          <ul className="list-disc space-y-2 pl-5">
            {GUIDES.map((g) => (
              <li key={g.slug}>
                <Link href={guidePath(g.slug)}>{g.title}</Link>
              </li>
            ))}
          </ul>
          <p>
            Playing with people you don&apos;t know is part of the fun. Our{" "}
            <Link href="/safety">safety tips</Link> explain how to block or
            report a player and keep your personal details private.
          </p>
        </div>
      </section>
    </main>
  );
}
