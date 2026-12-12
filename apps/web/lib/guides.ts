/** Long-form chess guides under /learn. Shared by the hub page, sitemap, footer and llms.txt. */
export interface Guide {
  slug: string;
  /** Page heading and link text. */
  title: string;
  /** `<title>` text; the layout template appends the site name. */
  seoTitle: string;
  /** Meta description and the hub page summary. */
  description: string;
}

export const GUIDES: Guide[] = [
  {
    slug: "how-chess-pieces-move",
    title: "How the chess pieces move",
    seoTitle: "How Chess Pieces Move: Rules for Beginners",
    description:
      "Every piece's move, plus castling, en passant, promotion, check, checkmate, stalemate and the ways a game can end in a draw.",
  },
  {
    slug: "chess-notation",
    title: "How to read chess notation",
    seoTitle: "How to Read Chess Notation (Algebraic)",
    description:
      "Learn algebraic notation so you can follow games, replay puzzles and review your own moves.",
  },
  {
    slug: "chess-openings-for-beginners",
    title: "Chess openings for beginners",
    seoTitle: "Chess Openings for Beginners: Principles and First Lines",
    description:
      "The opening principles that matter most, four openings worth learning first, and the early traps to avoid.",
  },
  {
    slug: "chess-tactics",
    title: "Chess tactics every player should know",
    seoTitle: "Chess Tactics: Forks, Pins, Skewers and More",
    description:
      "Forks, pins, skewers, discovered attacks and the other patterns that decide most games, with a routine to spot them.",
  },
  {
    slug: "basic-checkmates",
    title: "Basic checkmates",
    seoTitle: "Basic Checkmates: Queen, Rook and Back-Rank Mates",
    description:
      "How to finish a won game: mating with a queen, a rook or two rooks, and the back-rank mate.",
  },
  {
    slug: "endgame-basics",
    title: "Endgame basics",
    seoTitle: "Chess Endgame Basics: Kings, Pawns and Rooks",
    description:
      "King activity, the opposition, the rule of the square and the rook endgame ideas that save and win points.",
  },
  {
    slug: "time-controls",
    title: "Bullet, Blitz and Rapid explained",
    seoTitle: "Chess Time Controls: Bullet, Blitz and Rapid",
    description:
      "What 1+0, 3+2, 5+0 and 10+0 mean, which one suits you, and how to manage your clock.",
  },
];

export function guidePath(slug: string): string {
  return `/learn/${slug}`;
}

export function getGuide(slug: string): Guide {
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide) throw new Error(`Unknown guide: ${slug}`);
  return guide;
}
