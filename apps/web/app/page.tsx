import type { Metadata } from "next";
import { HomeChessWorkspace } from "@/components/chess/home-chess-workspace";
import { SiteHeader } from "@/components/site-header";
import { SITE_DESCRIPTION, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  path: "/",
  description: SITE_DESCRIPTION,
});

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col bg-slate-100 dark:bg-[#131c26]">
      <SiteHeader />
      <main className="flex min-h-0 flex-1">
        <HomeChessWorkspace />
      </main>
    </div>
  );
}
