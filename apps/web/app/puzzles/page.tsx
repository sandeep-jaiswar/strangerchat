import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@funstranger/ui/components/button";
import { PuzzleTrainer } from "@/components/chess/puzzle-trainer";
import { JsonLd } from "@/components/json-ld";
import { SITE_NAME, SITE_URL, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  path: "/puzzles",
  title: "Free Chess Puzzles & Tactics Trainer",
  description:
    "Sharpen your tactics with free interactive chess puzzles, build your daily streak, and play live Bullet, Blitz, or Rapid chess on Funstranger.",
});

const puzzleBreadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL },
    {
      "@type": "ListItem",
      position: 2,
      name: "Free Chess Puzzles",
      item: `${SITE_URL}/puzzles`,
    },
  ],
};

export default function PuzzlesPage() {
  return (
    <div className="flex min-h-full flex-col">
      <main className="mx-auto w-full max-w-5xl flex-1 space-y-6 px-4 py-5 sm:px-6 sm:py-8">
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">
          Free Chess Puzzles &amp; Tactics
        </h1>

        <PuzzleTrainer />

        <Button asChild variant="outline">
          <Link href="/play">
            Play chess
            <ArrowRight />
          </Link>
        </Button>

        <section className="grid gap-4 border-t pt-8 sm:grid-cols-2">
          <div className="rounded-xl border bg-card p-5">
            <h2 className="font-semibold">Back-Rank &amp; Corner Mates</h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Whenever a castled king is trapped behind its own unmoved pawns,
              check whether your rook or queen can invade the 8th rank for an
              instant back-rank checkmate.
            </p>
          </div>
          <div className="rounded-xl border bg-card p-5">
            <h2 className="font-semibold">
              Smothered Mates &amp; Knight Forks
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Knights shine in cramped positions. Always look for checks that
              attack two high-value pieces at once or trap an unguarded king in
              the corner. Ready for a real opponent?{" "}
              <Link
                href="/play"
                className="text-foreground underline underline-offset-2"
              >
                Play chess online
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
      <JsonLd data={puzzleBreadcrumbJsonLd} />
    </div>
  );
}
