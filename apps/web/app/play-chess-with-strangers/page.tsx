import { permanentRedirect } from "next/navigation";

export default function ChessLandingRedirect() {
  permanentRedirect("/play");
}
