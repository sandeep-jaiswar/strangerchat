"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  ChessKnight,
  ChevronRight,
  Puzzle,
  Trophy,
} from "lucide-react";
import { Badge } from "@funstranger/ui/components/badge";
import { Button } from "@funstranger/ui/components/button";
import { CHESS_PUZZLES, getDailyPuzzleIndex } from "@funstranger/protocol";
import { PuzzleBoard } from "@/components/chess/puzzle-board";
import { cn } from "@funstranger/ui/lib/utils";

export function HomeChessWorkspace() {
  const dailyIndex = getDailyPuzzleIndex();
  const [puzzleIndex, setPuzzleIndex] = useState(dailyIndex);
  const [solved, setSolved] = useState(false);
  const puzzle = CHESS_PUZZLES[puzzleIndex]!;
  const nextPuzzle = () => {
    setPuzzleIndex((current) => (current + 1) % CHESS_PUZZLES.length);
    setSolved(false);
  };

  return (
    <div className="flex min-h-full w-full flex-1 flex-col xl:flex-row">
      <section className="flex min-w-0 flex-1 flex-col justify-center px-3 py-4 sm:px-5 lg:px-7">
        <div className="mx-auto w-full max-w-[min(100%,52rem)]">
          <div className="mb-2 flex items-center justify-between gap-3 px-1">
            <div className="flex min-w-0 items-center gap-2">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-background text-primary shadow-sm">
                <ChessKnight className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">Daily puzzle</p>
                <p className="text-xs text-muted-foreground">
                  Free to play · No sign-in needed
                </p>
              </div>
            </div>
            <Badge variant="secondary" className="shrink-0">
              {puzzle.theme}
            </Badge>
          </div>

          <div className="mx-auto w-full max-w-[min(100%,calc(100dvh-20rem))] rounded-xl border bg-card p-2 shadow-sm sm:p-3">
            <PuzzleBoard puzzle={puzzle} onSolved={() => setSolved(true)} />
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <Button asChild size="lg" className="flex-1 sm:flex-none">
              <Link href="/play">
                <ChessKnight />
                Play chess
                <ArrowRight />
              </Link>
            </Button>
            <div className="flex items-center gap-2">
              <Button asChild size="lg" variant="outline">
                <Link href="/puzzles">All puzzles</Link>
              </Button>
              {solved && (
                <Button size="lg" variant="ghost" onClick={nextPuzzle}>
                  Next <ChevronRight />
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      <aside className="flex w-full shrink-0 flex-col border-t bg-background/70 xl:w-[22rem] xl:border-l xl:border-t-0">
        <div className="border-b p-4">
          <h1 className="text-base font-semibold">Play chess on Funstranger</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Find an opponent, challenge a friend, or practice against Stockfish.
          </p>
        </div>
        <div className="flex flex-1 flex-col gap-4 p-4">
          <section aria-labelledby="puzzle-moves-heading">
            <div className="mb-2 flex items-center justify-between">
              <h2 id="puzzle-moves-heading" className="text-sm font-semibold">
                Puzzle moves
              </h2>
              <span className="text-xs tabular-nums text-muted-foreground">
                #{puzzleIndex + 1}
              </span>
            </div>
            <div className="min-h-24 rounded-lg border bg-muted/35 p-3">
              <p className="text-sm font-medium">{puzzle.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Find the best move for{" "}
                {puzzle.fen.split(" ")[1] === "w" ? "White" : "Black"}.
              </p>
              {solved && (
                <p
                  className="mt-3 rounded-md bg-primary/10 px-2.5 py-2 text-sm font-semibold text-primary"
                  role="status"
                >
                  Solved · {puzzle.solution.join(" ")}
                </p>
              )}
            </div>
          </section>

          <section className="mt-auto rounded-xl border bg-card p-4">
            <h2 className="text-sm font-semibold">Ready for a game?</h2>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Choose Bullet, Blitz, or Rapid and meet a live opponent.
            </p>
            <Button asChild className="mt-3 w-full">
              <Link href="/play">
                Play online <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="outline" className="mt-2 w-full">
              <Link href="/play?mode=challenge">Challenge a friend</Link>
            </Button>
          </section>
        </div>
      </aside>
    </div>
  );
}
