import type { Metadata } from "next";
import Link from "next/link";
import { GuidePage, guideMetadata } from "@/components/learn/guide-page";

const slug = "chess-openings-for-beginners";

export const metadata: Metadata = guideMetadata(slug);

export default function Page() {
  return (
    <GuidePage
      slug={slug}
      lead="You don't need to memorise long lines to play a good opening. A few principles, and one or two openings you understand, will carry you a long way."
    >
      <h2>The five opening principles</h2>
      <ol>
        <li>
          <strong>Fight for the centre.</strong> The squares e4, d4, e5 and d5
          matter most, because pieces placed near them reach more of the board.
          A first move of e4 or d4 claims one of them straight away.
        </li>
        <li>
          <strong>Develop your pieces.</strong> Bring knights and bishops off
          the back rank early, usually knights before bishops, so they join the
          game.
        </li>
        <li>
          <strong>Castle early.</strong> Castling takes your king away from the
          centre, where files tend to open, and connects your rooks.
        </li>
        <li>
          <strong>Don&apos;t move the same piece twice without a reason.</strong>{" "}
          Every extra move with one piece is a move your other pieces did not
          get.
        </li>
        <li>
          <strong>Don&apos;t bring the queen out too soon.</strong> An early
          queen gets chased by smaller pieces, and each chase gives your
          opponent a free developing move.
        </li>
      </ol>
      <p>
        If you are not sure what to play, ask which of your pieces is doing
        the least and give it a job. That single question fixes most opening
        problems.
      </p>

      <h2>Four openings worth learning first</h2>
      <p>
        The lines below use{" "}
        <Link href="/learn/chess-notation">algebraic notation</Link>. Learn the
        idea behind each one, not just the moves, so you know what to do when
        your opponent leaves the book.
      </p>
      <h3>Italian Game (White)</h3>
      <p>
        <strong>1. e4 e5 2. Nf3 Nc6 3. Bc4.</strong> White takes the centre,
        attacks the e5 pawn and points the bishop at f7, the weakest square
        near Black&apos;s king. A typical plan is to castle, play c3 and d4,
        and build a strong pawn centre. It follows every opening principle,
        which makes it a natural first choice.
      </p>
      <h3>Queen&apos;s Gambit (White)</h3>
      <p>
        <strong>1. d4 d5 2. c4.</strong> White offers the c-pawn to pull
        Black&apos;s d-pawn away from the centre. It is not a real sacrifice:
        if Black takes with 2... dxc4, White usually wins the pawn back while
        building a big centre with e4. Black often declines with 2... e6 and
        holds the d5 point.
      </p>
      <h3>London System (White)</h3>
      <p>
        <strong>1. d4 followed by Bf4, Nf3, e3 and c3.</strong> White sets up
        the same solid structure against almost anything Black plays. It is
        popular in fast games because you spend little time thinking in the
        first few moves.
      </p>
      <h3>Sicilian Defence (Black)</h3>
      <p>
        <strong>1. e4 c5.</strong> Black fights for the d4 square from the
        side instead of copying White. It leads to unbalanced positions where
        both sides have chances to win, which is why it is the most common
        answer to 1. e4 among strong players. Against 1. d4, a simple choice
        for Black is 1... d5 and then 2... e6 against the Queen&apos;s Gambit.
      </p>

      <h2>Early traps to know</h2>
      <h3>Scholar&apos;s Mate</h3>
      <p>
        <strong>1. e4 e5 2. Qh5 Nc6 3. Bc4 Nf6?? 4. Qxf7#.</strong> The queen
        and bishop both aim at f7, and the queen captures there with
        checkmate. As Black, after 2. Qh5 Nc6 3. Bc4, play 3... g6 to block
        the queen, and after 4. Qf3 defend f7 with 4... Nf6. White&apos;s queen
        has then moved twice and you are ahead in development.
      </p>
      <h3>Fool&apos;s Mate</h3>
      <p>
        <strong>1. f3 e5 2. g4 Qh4#.</strong> The fastest checkmate possible.
        It happens because White weakened the diagonal leading to the king.
        The lesson carries into every game: be careful about pushing the f-
        and g-pawns in front of your king early on.
      </p>

      <h2>How to keep improving your openings</h2>
      <ul>
        <li>
          Pick one opening as White and one answer each to 1. e4 and 1. d4 as
          Black, and stick with them for a few weeks.
        </li>
        <li>
          After each game, replay the first ten moves and find the first move
          that broke a principle.
        </li>
        <li>
          Use a game against Stockfish in the <Link href="/play">play lobby</Link>{" "}
          to rehearse a new opening before trying it in a rated game.
        </li>
      </ul>
      <p>
        Openings matter less than you might think. Most games between club
        players are decided by a missed tactic, so the{" "}
        <Link href="/learn/chess-tactics">tactics guide</Link> is the best place
        to go next.
      </p>
    </GuidePage>
  );
}
