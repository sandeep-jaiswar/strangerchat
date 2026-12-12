import type { Metadata } from "next";
import Link from "next/link";
import { GuidePage, guideMetadata } from "@/components/learn/guide-page";

const slug = "how-chess-pieces-move";

export const metadata: Metadata = guideMetadata(slug);

export default function Page() {
  return (
    <GuidePage
      slug={slug}
      lead="Chess has six kinds of pieces and a handful of special rules. Once you know them, every game on the board makes sense."
    >
      <h2>The board and the setup</h2>
      <p>
        A chessboard has 64 squares in eight rows, called ranks, and eight
        columns, called files. Each player starts with 16 pieces: one king, one
        queen, two rooks, two bishops, two knights and eight pawns. Set the
        board so that each player has a light square in the bottom-right
        corner. The queen starts on the square of her own colour, so the white
        queen goes on a light square and the black queen on a dark one. White
        always moves first, and the players then take turns, one move each.
      </p>

      <h2>How each piece moves</h2>
      <ul>
        <li>
          <strong>King:</strong> one square in any direction. The king can never
          move to a square where it would be attacked.
        </li>
        <li>
          <strong>Queen:</strong> any number of squares in a straight line,
          along a rank, a file or a diagonal. It is the strongest piece.
        </li>
        <li>
          <strong>Rook:</strong> any number of squares along a rank or a file.
        </li>
        <li>
          <strong>Bishop:</strong> any number of squares along a diagonal. Each
          bishop stays on its starting colour for the whole game.
        </li>
        <li>
          <strong>Knight:</strong> in an L shape, two squares in one direction
          and then one square to the side. It is the only piece that can jump
          over other pieces.
        </li>
        <li>
          <strong>Pawn:</strong> one square straight forward, or two squares on
          its very first move. Pawns capture one square diagonally forward, and
          they never move backwards.
        </li>
      </ul>
      <p>
        Except for the knight, no piece can pass through another piece. You
        capture by moving onto a square held by an opponent&apos;s piece, which
        is then removed from the board. You can never capture your own pieces.
      </p>

      <h2>A rough value for each piece</h2>
      <p>
        Players use a simple point scale to judge trades: a pawn is worth 1, a
        knight or a bishop 3, a rook 5 and a queen 9. The king has no point
        value because losing it loses the game. The scale is a guide, not a
        law. An active knight can beat a buried rook, but if you give up a
        rook for a knight without a clear reason, you are usually worse.
      </p>

      <h2>The special moves</h2>
      <h3>Castling</h3>
      <p>
        Castling moves the king two squares towards a rook, and that rook jumps
        to the square the king crossed. It is the only move in which you move
        two pieces at once. It tucks your king away and brings a rook towards
        the centre. You can castle only if neither the king nor that rook has
        moved, there are no pieces between them, the king is not in check, and
        the king does not pass through or land on a square that is attacked.
      </p>
      <h3>En passant</h3>
      <p>
        If a pawn moves two squares forward from its starting square and lands
        right beside an enemy pawn, that enemy pawn may capture it as if it had
        moved only one square. The capture must be made on the very next move,
        or the chance is gone. The capturing pawn ends up on the square the
        other pawn skipped over.
      </p>
      <h3>Promotion</h3>
      <p>
        When a pawn reaches the far side of the board, it must be replaced by a
        queen, rook, bishop or knight of the same colour. Almost everyone picks
        a queen. Choosing a knight or a rook, called underpromotion, is useful
        only in rare positions, for example to give check or to avoid
        stalemate.
      </p>

      <h2>Check, checkmate and stalemate</h2>
      <p>
        A king that is attacked is in <strong>check</strong>. You must get out
        of check on your next move by moving the king, blocking the attack, or
        capturing the attacking piece. You may never make a move that leaves
        your own king in check.
      </p>
      <p>
        If the king is in check and there is no legal way out, it is{" "}
        <strong>checkmate</strong> and the game is over. If the player to move
        is not in check but has no legal move at all, it is{" "}
        <strong>stalemate</strong>, and the game is a draw. Stalemate is the
        reason a winning player has to stay careful right up to the end. The{" "}
        <Link href="/learn/basic-checkmates">basic checkmates guide</Link> shows
        how to finish a won game without falling into it.
      </p>

      <h2>Other ways a game ends</h2>
      <ul>
        <li>
          <strong>Resignation:</strong> a player can give up at any time.
        </li>
        <li>
          <strong>Running out of time:</strong> in a timed game, a player whose
          clock reaches zero loses, unless the opponent has too little material
          left to ever give checkmate, in which case it is a draw.
        </li>
        <li>
          <strong>Agreement:</strong> both players can agree to a draw.
        </li>
        <li>
          <strong>Repetition:</strong> if the same position occurs three times
          with the same player to move, the game can be drawn.
        </li>
        <li>
          <strong>The fifty-move rule:</strong> if fifty moves pass for each
          side with no capture and no pawn move, the game can be drawn.
        </li>
        <li>
          <strong>Insufficient material:</strong> if neither side has enough
          pieces left to give checkmate, such as king against king, or king and
          bishop against king, the game is drawn.
        </li>
      </ul>

      <h2>Where to go next</h2>
      <p>
        Once the moves feel natural, learn{" "}
        <Link href="/learn/chess-notation">how to read chess notation</Link> so
        you can follow puzzles and replay your games, then try a game against
        Stockfish in the <Link href="/play">play lobby</Link>. Those games are
        unrated, so you can try ideas without anything at stake.
      </p>
    </GuidePage>
  );
}
