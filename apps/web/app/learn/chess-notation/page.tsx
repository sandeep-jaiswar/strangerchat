import type { Metadata } from "next";
import Link from "next/link";
import { GuidePage, guideMetadata } from "@/components/learn/guide-page";

const slug = "chess-notation";

export const metadata: Metadata = guideMetadata(slug);

export default function Page() {
  return (
    <GuidePage
      slug={slug}
      lead="Algebraic notation is the short code players use to write down moves. Ten minutes with it lets you follow any game, book or puzzle."
    >
      <h2>Naming the squares</h2>
      <p>
        Every square has a name made of a letter and a number. The files, or
        columns, are lettered a to h from White&apos;s left to White&apos;s
        right. The ranks, or rows, are numbered 1 to 8 starting from
        White&apos;s side. So White&apos;s king starts on e1, Black&apos;s king
        on e8, and the corner to White&apos;s right is h1. The names never
        change, even when you look at the board from Black&apos;s side.
      </p>

      <h2>Naming the pieces</h2>
      <p>
        Each piece except the pawn has a capital letter: K for king, Q for
        queen, R for rook, B for bishop and N for knight. The knight gets N
        because K is already taken by the king. Pawns have no letter at all.
      </p>

      <h2>Writing a move</h2>
      <p>
        A move is the piece letter followed by the square it moves to. Nf3
        means a knight moves to f3. Bb5 means a bishop moves to b5. A pawn move
        is just the square: e4 means a pawn moves to e4.
      </p>
      <p>
        Moves are numbered in pairs, with White&apos;s move first. A common
        opening is written <strong>1. e4 e5 2. Nf3 Nc6 3. Bb5</strong>. That
        reads: White pushes the e-pawn to e4 and Black answers e5; White
        brings a knight to f3 and Black a knight to c6; then White moves a
        bishop to b5. When a line starts with a Black move, it is written with
        three dots, as in 3... a6.
      </p>

      <h2>Captures, checks and other symbols</h2>
      <ul>
        <li>
          <strong>x</strong> marks a capture. Bxc6 means a bishop captures on
          c6. For a pawn capture, write the file the pawn came from: exd5 means
          the e-pawn captures on d5.
        </li>
        <li>
          <strong>+</strong> marks check, as in Qh5+.
        </li>
        <li>
          <strong>#</strong> marks checkmate, as in Qxf7#.
        </li>
        <li>
          <strong>O-O</strong> is castling on the king&apos;s side, and{" "}
          <strong>O-O-O</strong> is castling on the queen&apos;s side.
        </li>
        <li>
          <strong>=</strong> shows promotion. e8=Q means a pawn reaches e8 and
          becomes a queen.
        </li>
      </ul>

      <h2>When two pieces can reach the same square</h2>
      <p>
        Sometimes two pieces of the same type could make the same move. Then
        you add the file, or the rank if the file is the same, of the piece
        that moved. If knights on b1 and f3 can both go to d2, Nbd2 means the
        b1 knight went. If rooks on a1 and a5 can both go to a3, R1a3 means the
        rook from a1 went.
      </p>

      <h2>Notes on the quality of a move</h2>
      <p>
        Books and engine reviews add marks after a move to comment on it: !
        for a good move, !! for a brilliant one, ? for a mistake, ?? for a
        blunder, !? for an interesting try and ?! for a dubious one. These are
        opinions, not part of the move itself.
      </p>

      <h2>Put it to use</h2>
      <p>
        The fastest way to learn notation is to use it. Replay a finished game
        from your match history and say each move out loud as it appears. Then
        read the{" "}
        <Link href="/learn/chess-openings-for-beginners">
          openings guide
        </Link>
        , where every line is written this way, and set the moves up on a board
        as you go.
      </p>
    </GuidePage>
  );
}
