import { permanentRedirect } from "next/navigation";

export default function MakeFriendsRedirect() {
  permanentRedirect("/play");
}
