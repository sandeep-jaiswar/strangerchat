"use client";

import { useState } from "react";
import { Bot, Check, ChessKnight, Copy, Link2 } from "lucide-react";
import {
  CHESS_PUZZLES,
  TIME_CONTROLS,
  getTimeControl,
  type ChatMode,
  type TimeControlId,
} from "@funstranger/protocol";
import { Button } from "@funstranger/ui/components/button";
import { cn } from "@funstranger/ui/lib/utils";
import { PuzzleBoard } from "@/components/chess/puzzle-board";
import { BOT_LEVELS, type BotDifficulty } from "@/lib/stockfish";

const TIME_CONTROL_LIST = Object.values(TIME_CONTROLS);

interface LobbyProps {
  signedIn: boolean;
  searching: boolean;
  timeControl: TimeControlId;
  ready: boolean;
  inviteCode: string | null;
  inviteMode: ChatMode | null;
  onTimeControlChange: (timeControl: TimeControlId) => void;
  onStart: () => void;
  onCreateInvite: () => void;
  onStartAi: (difficulty: BotDifficulty, timeControl: TimeControlId) => void;
  onCancel: () => void;
}

export function Lobby({
  signedIn,
  searching,
  timeControl,
  ready,
  inviteCode,
  inviteMode,
  onTimeControlChange,
  onStart,
  onCreateInvite,
  onStartAi,
  onCancel,
}: LobbyProps) {
  const waiting = searching || inviteCode !== null;
  const tcSpec = getTimeControl(timeControl);

  const [puzzleIndex, setPuzzleIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const inviteUrl =
    inviteCode && typeof window !== "undefined"
      ? `${window.location.origin}/c/${inviteCode}`
      : inviteCode
        ? `/c/${inviteCode}`
        : "";

  const copyInviteUrl = async () => {
    if (!inviteUrl) return;
    try {
      await navigator.clipboard.writeText(inviteUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts.
    }
  };

  const puzzle = CHESS_PUZZLES[puzzleIndex]!;

  return (
    <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-muted/35 [scrollbar-gutter:stable]">
      <div className="grid min-h-full content-start gap-3 p-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-4 md:p-4">
        <section aria-labelledby="play-heading" className="min-w-0 space-y-3">
          <div className="rounded-xl border bg-card p-4">
            <h1
              id="play-heading"
              className="text-2xl font-semibold tracking-tight"
            >
              Play chess
            </h1>
            <div className="mt-3 space-y-2">
              <div
                role="group"
                aria-label="Time control"
                className="grid grid-cols-4 gap-1.5"
              >
                {TIME_CONTROL_LIST.map((tc) => (
                  <button
                    key={tc.id}
                    type="button"
                    aria-pressed={tc.id === timeControl}
                    disabled={waiting}
                    onClick={() => onTimeControlChange(tc.id)}
                    className={cn(
                      "min-w-0 rounded-md border px-1 py-2 text-sm font-medium transition-colors disabled:cursor-default",
                      tc.id === timeControl
                        ? "border-primary bg-primary text-primary-foreground"
                        : "bg-background text-muted-foreground enabled:hover:bg-accent enabled:hover:text-foreground",
                    )}
                  >
                    <span className="block tabular-nums">{tc.label}</span>
                    <span className="block text-xs opacity-85">
                      {tc.category}
                    </span>
                  </button>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                Minutes per player + seconds added per move
              </p>
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              <Button
                size="lg"
                variant={inviteCode ? "outline" : "default"}
                disabled={inviteCode !== null || (!ready && !searching)}
                onClick={searching ? onCancel : onStart}
              >
                <ChessKnight />
                {searching ? "Cancel search" : "Play online"}
              </Button>
              <Button
                size="lg"
                variant="outline"
                disabled={searching || (!ready && !inviteCode)}
                onClick={inviteCode ? onCancel : onCreateInvite}
              >
                <Link2 />
                {inviteCode ? "Cancel invite" : "Challenge a friend"}
              </Button>
            </div>
            <div className="mt-3 grid min-h-26 content-start gap-2 rounded-lg border bg-muted/35 px-3 py-2.5">
              <p
                className="min-h-10 text-sm text-muted-foreground"
                role="status"
              >
                {inviteCode
                  ? `Share this private ${inviteMode === "chess" ? `${tcSpec.label} chess` : "chat"} link with your friend.`
                  : searching
                    ? `Finding an opponent for ${tcSpec.label} ${tcSpec.category}?`
                    : !signedIn
                      ? "Sign in with Google to play online or challenge a friend."
                      : !ready
                        ? "Connecting to the server?"
                        : "Choose online matchmaking or send a private challenge."}
              </p>
              {inviteCode && (
                <div className="flex items-center gap-2">
                  <input
                    readOnly
                    value={inviteUrl}
                    aria-label="Invite URL"
                    onFocus={(event) => event.currentTarget.select()}
                    className="h-8 min-w-0 flex-1 rounded-md border bg-background px-2 font-mono text-xs"
                  />
                  <Button
                    size="sm"
                    className="w-24"
                    onClick={() => void copyInviteUrl()}
                  >
                    {copied ? <Check /> : <Copy />}
                    {copied ? "Copied" : "Copy"}
                  </Button>
                </div>
              )}
            </div>
          </div>
          <section
            aria-labelledby="computer-heading"
            className="rounded-xl border bg-card p-4"
          >
            <h2
              id="computer-heading"
              className="flex items-center gap-2 font-semibold"
            >
              <Bot className="size-4 text-primary" />
              Play the computer
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Unrated Stockfish practice. No sign-in needed.
            </p>
            <div className="mt-3 grid grid-cols-3 gap-1.5">
              {(["casual", "club", "master"] as const).map((level) => (
                <Button
                  key={level}
                  variant="outline"
                  disabled={inviteCode !== null}
                  className="h-auto flex-col gap-0 px-1 py-2 capitalize"
                  onClick={() => {
                    if (searching) onCancel();
                    onStartAi(level, timeControl);
                  }}
                >
                  {level}
                  <span className="text-xs font-normal text-muted-foreground">
                    ~{BOT_LEVELS[level].rating}
                  </span>
                </Button>
              ))}
            </div>
          </section>
        </section>

        <section
          aria-labelledby="warmup-heading"
          className="min-w-0 rounded-xl border bg-card p-4"
        >
          <h2 id="warmup-heading" className="mb-3 font-semibold">
            Warm-up puzzle
          </h2>
          <div className="mx-auto w-full max-w-[clamp(12rem,calc(100dvh-15rem),42rem)]">
            <PuzzleBoard
              puzzle={puzzle}
              footerAction={
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() =>
                    setPuzzleIndex(
                      (previous) => (previous + 1) % CHESS_PUZZLES.length,
                    )
                  }
                >
                  Next
                </Button>
              }
            />
          </div>
        </section>
      </div>
    </div>
  );
}
