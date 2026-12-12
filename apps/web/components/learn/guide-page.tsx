import Link from "next/link";
import { ContentPage } from "@/components/content-page";
import { GUIDES, getGuide, guidePath } from "@/lib/guides";
import { pageMetadata } from "@/lib/site";

/** One chess guide: breadcrumb back to /learn, the article, and links to the other guides. */
export function GuidePage({
  slug,
  lead,
  children,
}: {
  slug: string;
  lead: string;
  children: React.ReactNode;
}) {
  const guide = getGuide(slug);
  const others = GUIDES.filter((g) => g.slug !== slug);

  return (
    <ContentPage
      title={guide.title}
      path={guidePath(slug)}
      parent={{ title: "Chess guides", path: "/learn" }}
      lead={lead}
    >
      {children}
      <h2>More chess guides</h2>
      <ul>
        {others.map((g) => (
          <li key={g.slug}>
            <Link href={guidePath(g.slug)}>{g.title}</Link>
          </li>
        ))}
      </ul>
    </ContentPage>
  );
}

/** Page metadata for a guide, from its entry in GUIDES. */
export function guideMetadata(slug: string) {
  const guide = getGuide(slug);
  return pageMetadata({
    path: guidePath(slug),
    title: guide.seoTitle,
    socialTitle: guide.title,
    description: guide.description,
  });
}
