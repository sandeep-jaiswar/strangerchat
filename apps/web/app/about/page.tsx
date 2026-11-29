import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/content-page";
import { pageMetadata } from "@/lib/site";

const title = "About Funstranger";
const description =
  "Funstranger is a free chess site for live games, private challenges, daily puzzles, and Stockfish practice.";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: "About Funstranger Chess",
  socialTitle: title,
  description,
});

export default function AboutPage() {
  return (
    <ContentPage
      title={title}
      path="/about"
      lead="Play live chess, challenge a friend, or practice at your own pace."
    >
      <h2>Play and practice</h2>
      <p>
        Choose Bullet, Blitz, or Rapid in the{" "}
        <Link href="/play">play lobby</Link>. Play a rated game against another
        player, share a private challenge link with a friend, or play an unrated
        game against Stockfish.
      </p>
      <p>
        Browse <Link href="/puzzles">daily puzzles</Link>, explore the{" "}
        <Link href="/leaderboard">leaderboard</Link>, and review completed games
        from your match history.
      </p>
      <h2>Accounts and friends</h2>
      <p>
        Google sign-in gives you access to live games, ratings, and your friends
        list. Other players see your Funstranger handle. You can chat during a
        game and send direct messages to mutual friends.
      </p>

      <h2>Stay safe</h2>
      <p>
        Funstranger is for adults 18 and over. Before you start, take two
        minutes to read our <Link href="/safety">safety tips</Link>, our{" "}
        <Link href="/terms">terms of service</Link> and our{" "}
        <Link href="/privacy">privacy policy</Link>.
      </p>
    </ContentPage>
  );
}
