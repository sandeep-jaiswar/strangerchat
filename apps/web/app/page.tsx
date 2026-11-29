import type { Metadata } from "next";
import { HomeChessWorkspace } from "@/components/chess/home-chess-workspace";
import { SITE_DESCRIPTION, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  path: "/",
  description: SITE_DESCRIPTION,
});

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-7 sm:px-8 sm:py-10 xl:px-14">
      <header className="mb-6">
        <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-primary uppercase">
          <span className="size-2 rotate-45 border border-current" aria-hidden="true" />
          Funstranger chess
        </p>
        <h1 className="mt-2 text-5xl leading-none font-bold tracking-[-0.075em] sm:text-7xl">
          Your move<span className="text-primary">.</span>
        </h1>
        <p className="mt-3 text-base text-muted-foreground">
          Find an opponent, challenge a friend, or practice against Stockfish.
        </p>
      </header>
      <HomeChessWorkspace />
    </main>
  );
}
