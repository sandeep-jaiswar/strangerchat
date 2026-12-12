import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Button } from "@funstranger/ui/components/button";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { JsonLd } from "./json-ld";

/** Long-form marketing page with visible + structured breadcrumbs and a closing call to action. */
export function ContentPage({
  title,
  lead,
  path,
  parent,
  children,
}: {
  title: string;
  lead: string;
  /** Route path, e.g. "/safety", used for the breadcrumb trail. */
  path: string;
  /** Optional middle breadcrumb, e.g. the guides hub for a single guide. */
  parent?: { title: string; path: string };
  children: React.ReactNode;
}) {
  const trail = [
    { name: SITE_NAME, path: "" },
    ...(parent ? [{ name: parent.title, path: parent.path }] : []),
    { name: title, path },
  ];
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: `${SITE_URL}${crumb.path}`,
    })),
  };

  return (
    <div className="flex min-h-full flex-col">
      <main className="club-main">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-1.5 text-xs text-muted-foreground"
        >
          <Link href="/" className="hover:text-foreground">
            {SITE_NAME}
          </Link>
          <ChevronRight className="size-3.5" aria-hidden />
          {parent && (
            <>
              <Link href={parent.path} className="hover:text-foreground">
                {parent.title}
              </Link>
              <ChevronRight className="size-3.5" aria-hidden />
            </>
          )}
          <span className="truncate text-foreground">{title}</span>
        </nav>

        <article>
          <h1 className="text-balance">{title}</h1>
          <p className="mt-4 text-lg text-pretty text-muted-foreground">
            {lead}
          </p>
          <div className="mt-10 max-w-prose space-y-4 leading-relaxed text-muted-foreground [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-2 [&_h2]:pt-6 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-foreground [&_h3]:pt-2 [&_h3]:font-semibold [&_h3]:text-foreground [&_li]:pl-1 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5 [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
            {children}
          </div>
        </article>

        <section className="mt-12 rounded-2xl border bg-card p-8 text-center">
          <h2 className="text-2xl font-bold tracking-tight">
            Ready to play chess?
          </h2>
          <p className="mt-2 text-muted-foreground">
            Choose a live game, a private challenge, or Stockfish practice.
          </p>
          <Button asChild size="lg" className="mt-6">
            <Link href="/play">
              Play chess
              <ArrowRight />
            </Link>
          </Button>
        </section>
      </main>
      <JsonLd data={breadcrumbJsonLd} />
    </div>
  );
}
