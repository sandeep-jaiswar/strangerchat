import { permanentRedirect } from "next/navigation";
import { normalizeInviteCode } from "@funstranger/protocol";

export default async function ChatRedirect({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { invite } = await searchParams;
  const code = normalizeInviteCode(
    typeof invite === "string" ? invite : undefined,
  );
  permanentRedirect(code ? `/play?invite=${code}` : "/play");
}
