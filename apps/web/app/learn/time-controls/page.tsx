import type { Metadata } from "next";
import Link from "next/link";
import { GuidePage, guideMetadata } from "@/components/learn/guide-page";

const slug = "time-controls";

export const metadata: Metadata = guideMetadata(slug);

export default function Page() {
  return (
    <GuidePage
      slug={slug}
      lead="Every live game on Funstranger is played with a clock. Picking the right time control, and using your time well, matters as much as knowing the moves."
    >
      <h2>How to read a time control</h2>
      <p>
        A time control is written as two numbers. The first is how many
        minutes each player starts with. The second is the increment, the
        number of seconds added to your clock after every move you make. So
        3+2 means three minutes each, plus two seconds per move. A second
        number of 0 means no time is ever added. Your clock runs only while it
        is your turn, and if it reaches zero you lose the game, unless your
        opponent has too little material left to ever give checkmate.
      </p>

      <h2>The time controls on Funstranger</h2>
      <ul>
        <li>
          <strong>Bullet, 1+0:</strong> one minute each for the whole game.
          It is fast and chaotic, and games are often decided by the clock
          rather than the board. Good for fun and for testing your instincts,
          not for learning new ideas.
        </li>
        <li>
          <strong>Blitz, 3+2:</strong> three minutes each with two seconds
          added per move. The increment means you can never be left with no
          time at all, so long endgames can still be played properly.
        </li>
        <li>
          <strong>Blitz, 5+0:</strong> five minutes each with no increment.
          You have more time early on, but you have to save some for the end.
        </li>
        <li>
          <strong>Rapid, 10+0:</strong> ten minutes each, the default on
          Funstranger. There is time to think about plans, calculate tactics
          and use the opening principles properly.
        </li>
      </ul>

      <h2>Which one should you play?</h2>
      <p>
        If you are trying to improve, play mostly Rapid. Slower games give you
        time to use what you learn, such as the routine of checks, captures
        and threats from the{" "}
        <Link href="/learn/chess-tactics">tactics guide</Link>, and they leave
        you with games worth reviewing afterwards. Play Blitz once those
        habits come quickly, and treat Bullet as a warm-up or a break. Your
        rating may differ a lot between them, which is normal.
      </p>

      <h2>Managing your clock</h2>
      <ul>
        <li>
          <strong>Move quickly in the opening.</strong> Play the opening you
          know at a steady pace and save your time for the middlegame, where
          the real decisions are.
        </li>
        <li>
          <strong>Spend time at the turning points.</strong> Think longest
          when you are about to trade pieces, when pawns are about to change
          shape, or when a tactic might be on the board. Simple moves deserve
          simple thinking.
        </li>
        <li>
          <strong>Watch your opponent&apos;s clock as well as your own.</strong>{" "}
          If they are short of time, keep the position complicated and make
          them find moves. If you are short, simplify and play safe moves.
        </li>
        <li>
          <strong>Don&apos;t premove in positions with tactics.</strong> Moving
          instantly can save time in an ending, but it is how pieces get left
          hanging.
        </li>
        <li>
          <strong>Use the increment.</strong> In 3+2, every move adds time, so
          in a long ending you can keep making quick, safe moves and never
          drop below a few seconds.
        </li>
      </ul>

      <h2>Practise without the pressure</h2>
      <p>
        Puzzles have no clock, and games against Stockfish are unrated and
        need no sign-in, so both are low-stakes practice for the skills the
        clock later tests. Try the{" "}
        <Link href="/puzzles">daily puzzles</Link>, then pick a time control
        in the <Link href="/play">play lobby</Link>.
      </p>
    </GuidePage>
  );
}
