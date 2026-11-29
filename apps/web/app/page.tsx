import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bot, ChessKnight, Trophy, Users } from "lucide-react";
import { Button } from "@funstranger/ui/components/button";
import { HeroWarmupPuzzle } from "@/components/chess/hero-warmup-puzzle";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SITE_DESCRIPTION, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  path: "/",
  description: SITE_DESCRIPTION,
});

const features = [
  {
    icon: ChessKnight,
    title: "Live chess",
    description: "Pick Bullet, Blitz, or Rapid and play for a rating.",
    href: "/play",
  },
  {
    icon: Users,
    title: "Private challenges",
    description: "Send a friend a link to join your game directly.",
    href: "/play",
  },
  {
    icon: Bot,
    title: "Stockfish practice",
    description: "Play an unrated game at a difficulty you choose.",
    href: "/play",
  },
  {
    icon: Trophy,
    title: "Leaderboard",
    description: "See the top chess ratings and puzzle streaks.",
    href: "/leaderboard",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="border-b bg-card/40">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
            <div className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
              <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-6xl">
                Play chess on Funstranger
              </h1>
              <p className="mt-5 text-pretty text-lg text-muted-foreground">
                Find a live opponent, challenge a friend, or sharpen your
                tactics with a daily puzzle.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                <Button asChild size="lg">
                  <Link href="/play">
                    <ChessKnight />
                    Play chess
                    <ArrowRight />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/puzzles">Solve puzzles</Link>
                </Button>
              </div>
            </div>
            <HeroWarmupPuzzle />
          </div>
        </section>
        <section
          aria-label="Ways to play"
          className="mx-auto grid max-w-6xl gap-4 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4"
        >
          {features.map(({ icon: Icon, title, description, href }) => (
            <Link
              key={title}
              href={href}
              className="rounded-xl border bg-card p-5 transition-colors hover:bg-accent"
            >
              <Icon aria-hidden className="mb-3 size-5 text-primary" />
              <h2 className="font-semibold">{title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {description}
              </p>
            </Link>
          ))}
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
