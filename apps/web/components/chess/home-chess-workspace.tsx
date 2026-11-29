"use client";

import { useState } from "react";
import Link from "next/link";
import { ChessKnight } from "lucide-react";
import { Button } from "@funstranger/ui/components/button";
import {
  CHESS_PUZZLES,
  TIME_CONTROLS,
  getDailyPuzzleIndex,
} from "@funstranger/protocol";
import { PuzzleBoard } from "@/components/chess/puzzle-board";

const featuredTimeControls = [
  TIME_CONTROLS.bullet_1_0,
  TIME_CONTROLS.blitz_3_2,
  TIME_CONTROLS.rapid_10_0,
];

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
    <div className="grid max-w-xl items-start gap-6 md:max-w-none md:grid-cols-[minmax(0,1fr)_minmax(16rem,0.67fr)] xl:gap-7">
      <section className="min-w-0" aria-labelledby="puzzle-heading">
        <h2 id="puzzle-heading" className="mb-2 text-sm font-semibold">
          {puzzleIndex === dailyIndex ? "Daily puzzle" : "Practice puzzle"}
        </h2>
        <PuzzleBoard puzzle={puzzle} onSolved={() => setSolved(true)} />
        {solved && (
          <Button variant="outline" size="sm" className="mt-2" onClick={nextPuzzle}>
            Next puzzle
          </Button>
        )}
      </section>

      <aside className="min-w-0 rounded-2xl border bg-card p-5 md:mt-7 xl:p-6">
        <div className="mb-3 grid size-11 place-items-center rounded-xl bg-accent text-primary">
          <ChessKnight className="size-6" aria-hidden="true" />
        </div>
        <h2 className="text-3xl font-bold tracking-[-0.055em]">Play chess</h2>
        <p className="mt-1 mb-5 text-muted-foreground">
          Choose a time control to get started.
        </p>
        <div className="mb-3 grid grid-cols-3 gap-2" aria-label="Time controls">
          {featuredTimeControls.map(({ id, label, category }) => (
            <Link
              key={id}
              href={"/play?time=" + id}
              className="rounded-lg border bg-secondary px-1 py-2.5 text-center text-sm hover:border-primary hover:text-primary"
            >
              <span className="block font-bold">{label}</span>
              <span className="text-xs text-muted-foreground">{category}</span>
            </Link>
          ))}
        </div>
        <Button asChild size="lg" className="w-full font-bold">
          <Link href="/play">Open play lobby</Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="mt-2 w-full">
          <Link href="/puzzles">Browse puzzles</Link>
        </Button>
      </aside>
    </div>
  );
}
