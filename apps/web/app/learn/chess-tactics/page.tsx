import type { Metadata } from "next";
import Link from "next/link";
import { GuidePage, guideMetadata } from "@/components/learn/guide-page";

const slug = "chess-tactics";

export const metadata: Metadata = guideMetadata(slug);

export default function Page() {
  return (
    <GuidePage
      slug={slug}
      lead="A tactic is a short sequence of moves that wins material or gives checkmate. A small set of patterns decides most games, and you can learn to spot them."
    >
      <h2>The fork</h2>
      <p>
        A fork is one piece attacking two or more enemy pieces at once. Your
        opponent can usually save only one of them. Knights are the best
        forking pieces because their L-shaped move is easy to overlook, and a
        knight fork that hits the king and the queen together is often enough
        to win the game. Pawns fork too: a pawn pushed between two pieces
        attacks both diagonally.
      </p>
      <p>
        To find forks, look for two enemy pieces that are not protected, or
        that are worth more than your attacker, and ask whether one of your
        pieces can reach a square that hits both.
      </p>

      <h2>The pin</h2>
      <p>
        A pin happens when a bishop, rook or queen attacks a piece that cannot
        move without exposing something more valuable behind it. If the piece
        behind is the king, the pinned piece is not allowed to move at all;
        this is an absolute pin. If the piece behind is the queen or a rook,
        moving is legal but costly; this is a relative pin. Pinned pieces are
        good targets, because they cannot run away. Attack them again,
        especially with a pawn.
      </p>

      <h2>The skewer</h2>
      <p>
        A skewer is a pin turned around. You attack a valuable piece, it moves
        out of the way, and you capture the piece behind it. A typical example
        is a rook check that forces the king aside and then wins the queen or
        rook standing on the same line.
      </p>

      <h2>Discovered attacks and double check</h2>
      <p>
        When one of your pieces stands in front of another of your long-range
        pieces, moving the front piece suddenly opens an attack from the one
        behind. This is a discovered attack. It is powerful because the piece
        that moves can make a threat of its own at the same time, so your
        opponent faces two threats in one move.
      </p>
      <p>
        If the opened line gives check, it is a discovered check. If the piece
        that moved also gives check, it is a double check, and the only legal
        answer is to move the king, because no single move can block or
        capture two attackers.
      </p>

      <h2>Removing the defender</h2>
      <p>
        Sometimes a piece is safe only because something guards it. Capture,
        chase or distract that guard, and the piece it was protecting falls.
        Before you trade, always ask what the piece you are taking was
        defending.
      </p>

      <h2>The back-rank mate</h2>
      <p>
        After castling, the king often sits behind its own pawns with no
        escape square. A rook or queen that reaches the back rank then gives
        checkmate. Defend against it by keeping a rook on the back rank or by
        giving your king an escape square with a pawn move such as h3 or h6
        once the position is calm. The{" "}
        <Link href="/learn/basic-checkmates">basic checkmates guide</Link>{" "}
        covers this pattern in more detail.
      </p>

      <h2>A routine for every move: checks, captures, threats</h2>
      <p>
        Before you move, scan the board in this order:
      </p>
      <ol>
        <li>
          <strong>Checks.</strong> Every check you can give, even ones that
          look silly. Forcing moves limit your opponent&apos;s replies, which
          makes them easy to calculate.
        </li>
        <li>
          <strong>Captures.</strong> Every capture, and what you would lose
          after the recapture.
        </li>
        <li>
          <strong>Threats.</strong> Moves that attack something, and what your
          opponent is threatening right now.
        </li>
      </ol>
      <p>
        Then do one last blunder check: after your move, which of your pieces
        is unprotected, and can your opponent check you? This habit alone
        saves more points than any opening you can learn.
      </p>

      <h2>How to get better at tactics</h2>
      <ul>
        <li>
          Solve a few <Link href="/puzzles">puzzles</Link> every day. Short,
          regular sessions build pattern memory faster than one long one.
        </li>
        <li>
          Try to solve each puzzle completely in your head before you move a
          piece.
        </li>
        <li>
          When you get one wrong, find the pattern it used and name it: fork,
          pin, skewer, discovery, or removing the defender.
        </li>
        <li>
          Review your own games with the Stockfish analysis after each game,
          and look for the tactics both players missed.
        </li>
      </ul>
    </GuidePage>
  );
}
