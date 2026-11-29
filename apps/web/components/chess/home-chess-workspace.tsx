"use client";

import { useState } from "react";
import Link from "next/link";
import { ChessKnight } from "lucide-react";
import { Badge } from "@funstranger/ui/components/badge";
import { Button } from "@funstranger/ui/components/button";
import { CHESS_PUZZLES, getDailyPuzzleIndex } from "@funstranger/protocol";
import { PuzzleBoard } from "@/components/chess/puzzle-board";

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
    <div className="grid min-h-full w-full min-w-0 flex-1 md:grid-cols-[minmax(0,1.6fr)_minmax(15rem,1fr)]">
      <section className="min-w-0 p-3 md:p-4">
        <div className="mx-auto w-full max-w-[clamp(12rem,calc(100dvh-15rem),46rem)]">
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

          <div className="rounded-xl border bg-card p-2 shadow-sm sm:p-3">
            <PuzzleBoard puzzle={puzzle} onSolved={() => setSolved(true)} />
          </div>

          <div className="mt-3 grid grid-cols-[1fr_auto_auto] gap-1.5">
            <Button asChild size="lg" className="min-w-0 px-2">
              <Link href="/play">
                <ChessKnight />
                Play chess
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="px-2">
              <Link href="/puzzles">All puzzles</Link>
            </Button>
            <Button
              size="lg"
              variant="ghost"
              className="px-2"
              disabled={!solved}
              onClick={nextPuzzle}
            >
              Next
            </Button>
          </div>
        </div>
      </section>

      <aside className="flex min-w-0 flex-col border-t bg-background/70 md:border-l md:border-t-0">
        <div className="border-b p-4">
          <h1 className="text-base font-semibold">Play chess on Funstranger</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Find an opponent, challenge a friend, or practice against Stockfish.
          </p>
        </div>
        <div className="p-4">
          <section aria-labelledby="puzzle-moves-heading">
            <div className="mb-2 flex items-center justify-between">
              <h2 id="puzzle-moves-heading" className="text-sm font-semibold">
                Puzzle objective
              </h2>
            </div>
            <div className="min-h-32 rounded-lg border bg-muted/35 p-3">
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
        </div>
      </aside>
    </div>
  );
}
