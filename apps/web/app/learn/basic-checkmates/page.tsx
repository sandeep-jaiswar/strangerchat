import type { Metadata } from "next";
import Link from "next/link";
import { GuidePage, guideMetadata } from "@/components/learn/guide-page";

const slug = "basic-checkmates";

export const metadata: Metadata = guideMetadata(slug);

export default function Page() {
  return (
    <GuidePage
      slug={slug}
      lead="Winning material is only half the job. These checkmates turn an extra queen or rook into a win, quickly and without stalemate."
    >
      <h2>The idea behind every basic mate</h2>
      <p>
        A lone king can only be checkmated on the edge of the board, and
        usually only with help from your own king. So every technique below
        has the same shape: push the enemy king to the edge, bring your king
        closer, and then deliver mate. Watch the clock too. In a timed game
        you need to know these well enough to play them quickly.
      </p>

      <h2>Two rooks: the ladder</h2>
      <p>
        This is the easiest mate and needs no help from your king. Put one
        rook on the rank next to the enemy king to cut it off, then give check
        with the other rook on the king&apos;s own rank. The king must step
        back. Move the first rook past the second to give the next check, and
        keep stepping the rooks forward like the rungs of a ladder until the
        king reaches the edge and has nowhere to go. If the king comes close
        to a rook, move that rook to the far side of the board along its rank,
        then carry on.
      </p>

      <h2>King and queen against king</h2>
      <p>
        With best play this mate never takes more than ten moves.
      </p>
      <ol>
        <li>
          Place your queen a knight&apos;s move away from the enemy king. This
          traps the king in a box.
        </li>
        <li>
          Each time the king moves, move the queen to keep that knight&apos;s
          move distance. The box gets smaller until the king is stuck on the
          edge, shuffling between two squares.
        </li>
        <li>
          Stop shrinking the box now and bring your own king forward until it
          protects a square next to the enemy king.
        </li>
        <li>
          Give checkmate with the queen on the edge, protected by your king or
          sitting right in front of the enemy king.
        </li>
      </ol>
      <p>
        The danger is <strong>stalemate</strong>. If the enemy king has no
        legal move and is not in check, the game is a draw. Before every queen
        move, check that the king will still have a square to go to.
      </p>

      <h2>King and rook against king</h2>
      <p>
        This one takes more patience, up to sixteen moves with best play,
        because the rook cannot control as many squares as a queen.
      </p>
      <ol>
        <li>
          Use the rook to cut the enemy king off on one side of a rank or file.
        </li>
        <li>
          Walk your king towards the enemy king. When the two kings stand
          directly facing each other with one square between them, this is
          called opposition. Now give check with the rook along the line the
          enemy king stands on, and it has to step back one line.
        </li>
        <li>
          If the enemy king steps away instead, use a quiet rook move, called a
          waiting move, to keep the cut-off and give the move back to your
          opponent.
        </li>
        <li>
          Repeat until the king is on the edge, then check along the edge with
          the kings facing each other. That is checkmate.
        </li>
      </ol>
      <p>
        Keep the rook far away from the enemy king, so it can&apos;t be
        attacked, and remember that the rook needs your king&apos;s help at
        every step.
      </p>

      <h2>The back-rank mate</h2>
      <p>
        In real games, the most common mate happens with many pieces still on
        the board. A castled king sits behind three unmoved pawns, the back
        rank is left without a defender, and a rook or queen lands on it with
        check. The king can&apos;t move forward through its own pawns, so it is
        checkmate.
      </p>
      <p>
        Look for it in your opponent&apos;s position whenever their rooks leave
        the back rank. Guard against it in yours by keeping one rook at home,
        or by making a small escape square for the king with h3 or h6 once you
        have time.
      </p>

      <h2>Practise until it is automatic</h2>
      <p>
        Play each ending out on a board, alone or with a friend, until you can
        do it without thinking. Then look for back-rank patterns in the{" "}
        <Link href="/puzzles">daily puzzles</Link>. For the endings where both
        sides still have pawns, read the{" "}
        <Link href="/learn/endgame-basics">endgame basics guide</Link>.
      </p>
    </GuidePage>
  );
}
