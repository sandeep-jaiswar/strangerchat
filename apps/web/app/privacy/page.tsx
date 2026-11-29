import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  path: "/privacy",
  title: "Privacy Policy",
  description:
    "How Funstranger handles Google sign-in, game chat, mutual friend DMs, chess ratings, and safety reports.",
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This page explains what Funstranger (funstranger.in) collects and why.
      </p>
      <h2>Account information</h2>
      <p>
        When you sign in with Google we receive your name, email address and
        profile picture. We use them only to identify your account. They are
        never shown to people you chat with — other users only see your
        anonymous Funstranger handle if you become mutual friends.
      </p>
      <h2>Messages and chess games</h2>
      <p>
        Stranger chat messages are relayed in real time between you and your
        chat partner and are not stored on our servers once delivered. If two
        users mutually accept a friend request, direct messages between those
        friends and completed chess game records/ratings are stored so you can
        stay connected.
      </p>
      <h2>Safety and moderation records</h2>
      <p>
        If you block or report a user, we store that block or report against the
        relevant account IDs to prevent future matching and enforce bans against
        abusive behaviour.
      </p>
      <h2>Analytics, cookies and local storage</h2>
      <p>
        We use PostHog (EU Cloud) for product analytics. Analytics exclude
        private messages, Google names, and email addresses. Sign-in uses a
        session cookie, and your browser stores preferences such as your theme.
      </p>
      <h2>Contact</h2>
      <p>
        For privacy questions, data deletion requests or abuse reports, email{" "}
        <a
          href="mailto:jaiswarsandeep119@gmail.com"
          className="underline underline-offset-2"
        >
          jaiswarsandeep119@gmail.com
        </a>
        .
      </p>
    </LegalPage>
  );
}
