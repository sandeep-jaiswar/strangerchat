import type { Metadata } from "next";
import { HomeChessWorkspace } from "@/components/chess/home-chess-workspace";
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
    </main>
  );
}
