"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChessKnight, Puzzle, Trophy } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { HeaderAuth } from "@/components/auth-cta";

const links = [
  { href: "/play", label: "Play", icon: ChessKnight },
  { href: "/puzzles", label: "Puzzles", icon: Puzzle },
  { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="club-shell">
      <aside className="club-rail">
        <Link href="/" className="club-brand">
          <span aria-hidden="true">♞</span>
          <b>
            funstranger<span>.</span>
          </b>
        </Link>
        <nav aria-label="Chess" className="club-nav">
          {links.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={
                pathname === href || (href === "/play" && pathname === "/")
                  ? "page"
                  : undefined
              }
              className="club-nav-link"
            >
              <Icon className="size-4 shrink-0" aria-hidden="true" />
              {label}
            </Link>
          ))}
        </nav>
        <div className="club-account">
          <ThemeToggle />
          <HeaderAuth />
        </div>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
