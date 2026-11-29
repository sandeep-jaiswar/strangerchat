"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChessKnight, Puzzle, Trophy } from "lucide-react";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { HeaderAuth } from "@/components/auth-cta";
import { cn } from "@funstranger/ui/lib/utils";

const links = [
  { href: "/play", label: "Play", icon: ChessKnight },
  { href: "/puzzles", label: "Puzzles", icon: Puzzle },
  { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
];

export function ChessNavigation({ home = false }: { home?: boolean }) {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Chess"
      className={home ? "club-nav" : "grid shrink-0 grid-cols-3 gap-1 border-b bg-card p-1.5 xl:w-52 xl:auto-rows-min xl:grid-cols-1 xl:border-r xl:border-b-0 xl:px-4 xl:py-6"}
    >
      {links.map(({ href, label, icon: Icon }) => {
        const active =
          pathname === href || (href === "/play" && pathname === "/");
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              home ? "club-nav-link" : "flex min-h-11 items-center justify-center gap-2.5 rounded-lg px-1 text-sm font-semibold text-muted-foreground hover:bg-accent hover:text-foreground xl:justify-start xl:px-3",
              active && "bg-accent text-accent-foreground",
            )}
          >
            <Icon className="size-4 shrink-0" aria-hidden="true" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/") {
    return (
      <div className="club-shell">
        <aside className="club-rail">
          <Link href="/" className="club-brand">
            <span aria-hidden="true">♞</span>
            <b>funstranger<span>.</span></b>
          </Link>
          <ChessNavigation home />
          <div className="club-account">
            <ThemeToggle />
            <HeaderAuth />
          </div>
        </aside>
        {children}
      </div>
    );
  }
  if (
    pathname === "/play" ||
    pathname === "/chat" ||
    pathname.startsWith("/c/")
  ) {
    return <>{children}</>;
  }

  return (
    <div className="flex h-dvh min-h-0 flex-col overflow-hidden bg-background">
      <header className="shrink-0 border-b bg-card pt-[env(safe-area-inset-top)]">
        <div className="flex h-14 items-center justify-between gap-2 px-3 sm:px-4">
          <Logo />
          <div className="flex items-center gap-1.5">
            <ThemeToggle />
            <HeaderAuth />
          </div>
        </div>
      </header>
      <div className="flex min-h-0 flex-1 flex-col xl:flex-row">
        <ChessNavigation />
        <div className="min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-gutter:stable]">
          {children}
        </div>
      </div>
    </div>
  );
}
