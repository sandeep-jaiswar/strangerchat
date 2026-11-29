"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChessKnight, Puzzle, Trophy } from "lucide-react";
import { Button } from "@funstranger/ui/components/button";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { HeaderAuth } from "@/components/auth-cta";
import { cn } from "@funstranger/ui/lib/utils";

const links = [
  { href: "/play", label: "Play", icon: ChessKnight },
  { href: "/puzzles", label: "Puzzles", icon: Puzzle },
  { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
];

const standaloneRoutes = ["/play", "/chat", "/c/"];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (
    standaloneRoutes.some(
      (route) => pathname === route || pathname.startsWith(route),
    )
  ) {
    return <>{children}</>;
  }

  return (
    <div className="flex h-dvh min-h-0 flex-col overflow-hidden bg-slate-100 dark:bg-[#131c26]">
      <header className="z-20 flex h-14 shrink-0 items-center justify-between border-b bg-background px-4 sm:px-6">
        <Logo />
        <ThemeToggle />
      </header>
      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-52 shrink-0 flex-col border-r bg-background xl:flex">
          <nav aria-label="Chess" className="space-y-1 p-3">
            {links.map(({ href, label, icon: Icon }) => {
              const active =
                href === "/play"
                  ? pathname === "/" || pathname === "/play"
                  : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground",
                    active && "bg-primary/10 text-primary",
                  )}
                >
                  <Icon className="size-4" />
                  {label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-auto border-t p-3">
            <HeaderAuth />
          </div>
        </aside>
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <nav
            aria-label="Chess"
            className="flex shrink-0 gap-2 overflow-x-auto border-b bg-background px-3 py-2 xl:hidden"
          >
            {links.map(({ href, label, icon: Icon }) => (
              <Button
                key={href}
                asChild
                size="sm"
                variant={
                  pathname === href || (href === "/play" && pathname === "/")
                    ? "secondary"
                    : "ghost"
                }
              >
                <Link href={href}>
                  <Icon />
                  {label}
                </Link>
              </Button>
            ))}
            <div className="ml-auto">
              <HeaderAuth />
            </div>
          </nav>
          <div className="min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
