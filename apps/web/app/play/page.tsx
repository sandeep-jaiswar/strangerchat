import type { Metadata } from "next";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { isTimeControlId, normalizeInviteCode } from "@funstranger/protocol";
import { ChatRoom } from "@/components/chat/chat-room";
import { authOptions } from "@/lib/auth";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMetadata({
    path: "/play",
    title: "Play chess",
    description:
      "Find a live chess opponent, invite a friend, or practice against Stockfish.",
  }),
};

export default async function PlayPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const invite = normalizeInviteCode(
    typeof params.invite === "string" ? params.invite : undefined,
  );
  const timeControl = isTimeControlId(params.time) ? params.time : undefined;

  const session = await getServerSession(authOptions);
  if (invite && !session?.user) {
    redirect(
      `/login?callbackUrl=${encodeURIComponent(`/play?invite=${invite}`)}`,
    );
  }

  return (
    <ChatRoom
      chessFirst
      user={session?.user}
      initialInviteCode={invite}
      initialTimeControl={timeControl}
    />
  );
}
