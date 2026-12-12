import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/content-page";
import { GUIDES, guidePath } from "@/lib/guides";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  path: "/learn",
  title: "Learn Chess: Free Guides for Beginners",
  socialTitle: "Free chess guides",
  description:
    "Free chess guides: the rules, notation, openings, tactics, checkmates, endgames and time controls, written for players who want to improve.",
});

export default function LearnPage() {
  return (
    <ContentPage
      title="Chess guides"
      path="/learn"
      lead="Short, practical guides that take you from the rules to winning endgames. Read one, then put it to work in a puzzle or a live game."
    >
      <p>
        New to chess? Start with the rules and notation, then work through the
        guides in order. If you already play, jump to whatever cost you your
        last game: a missed fork, a drawn endgame, or a clock that ran out.
      </p>
      <ul>
        {GUIDES.map((g) => (
          <li key={g.slug}>
            <Link href={guidePath(g.slug)}>{g.title}</Link>: {g.description}
          </li>
        ))}
      </ul>
      <h2>Practice what you read</h2>
      <p>
        Reading builds understanding; playing builds habits. Try the{" "}
        <Link href="/puzzles">free puzzles</Link> to drill tactics, play
        Stockfish when you want to test an idea without pressure, and play a
        live game in the <Link href="/play">play lobby</Link> when you are
        ready. After each game, open the replay and look for the moment the
        game turned.
      </p>
    </ContentPage>
  );
}
