import type { Metadata } from "next";
import Link from "next/link";
import { GuidePage, guideMetadata } from "@/components/learn/guide-page";

const slug = "endgame-basics";

export const metadata: Metadata = guideMetadata(slug);

export default function Page() {
  return (
    <GuidePage
      slug={slug}
      lead="When the queens come off, the game changes character. A few endgame ideas will turn many of your draws into wins and many of your losses into draws."
    >
      <h2>Your king becomes a fighting piece</h2>
      <p>
        In the opening and middlegame the king hides. In the endgame there are
        too few attackers left to threaten it, so it should march to the
        centre and join the fight. A king in the middle of the board can
        attack pawns, support its own passed pawn and stop the enemy&apos;s.
        As soon as the queens are traded, ask yourself whether your king can
        come forward.
      </p>

      <h2>Passed pawns must be pushed</h2>
      <p>
        A passed pawn is one with no enemy pawn in front of it or on either
        neighbouring file, so no pawn can stop it on its way to promotion.
        Passed pawns tie down enemy pieces, which must keep watch over them. A
        passed pawn that is also protected by another pawn is especially
        strong. When you have one, support it and push it. When your opponent
        has one, block it, ideally with a piece directly in front of it.
      </p>

      <h2>The rule of the square</h2>
      <p>
        Can your king catch a passed pawn on its own? Picture a square on the
        board: one side runs from the pawn to its promotion square, and the
        square extends sideways by the same number of squares. If your king
        can step inside that square on your move, it catches the pawn. If not,
        the pawn promotes. A pawn still on its starting square can move two
        squares at once, so count it as if it already stood one square
        further forward.
      </p>

      <h2>The opposition</h2>
      <p>
        When two kings stand on the same file or rank with one square between
        them, they are in opposition. Kings can never stand next to each
        other, so the player who has to move must give way. The side that
        does not have to move is said to have the opposition.
      </p>
      <p>
        This decides king and pawn endings. With a king and one pawn against a
        lone king, the stronger side usually wins if its king gets in front of
        the pawn and takes the opposition, because the defending king is then
        pushed aside and the pawn walks through. If the defending king gets in
        front of the pawn and keeps the opposition, it is usually a draw. One
        exception to remember: a rook pawn, on the a- or h-file, is almost
        always a draw if the defending king reaches the corner in front of it.
      </p>

      <h2>Rook endgames</h2>
      <p>
        Rook endings are the most common endings in real games. Three ideas
        cover most of them:
      </p>
      <ul>
        <li>
          <strong>Rooks belong behind passed pawns.</strong> Whether the pawn
          is yours or your opponent&apos;s, a rook behind it gains strength as
          the pawn advances.
        </li>
        <li>
          <strong>Activity matters more than a pawn.</strong> An active rook
          that attacks pawns or cuts off the enemy king is often worth more
          than the pawn you might give up to activate it.
        </li>
        <li>
          <strong>Cut the king off.</strong> A rook that keeps the enemy king
          away from your passed pawn, along a file or rank, is often the whole
          winning plan.
        </li>
      </ul>

      <h2>When to trade</h2>
      <p>
        If you are ahead in material, trade pieces, not pawns. Every piece
        trade makes your extra material count for more, while pawns give you
        the chance to make a new queen. If you are behind, trade pawns, not
        pieces. With few pawns left, many endings become impossible to win
        even with an extra piece. A lone knight or bishop with no pawns, for
        example, cannot give checkmate.
      </p>

      <h2>Where to go next</h2>
      <p>
        Learn the{" "}
        <Link href="/learn/basic-checkmates">basic checkmates</Link> so you can
        finish once a pawn promotes. In faster games, endings are often
        decided on the clock, so the{" "}
        <Link href="/learn/time-controls">time controls guide</Link> is worth a
        read too.
      </p>
    </GuidePage>
  );
}
