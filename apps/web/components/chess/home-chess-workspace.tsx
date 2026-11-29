"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  DEFAULT_TIME_CONTROL,
  TIME_CONTROLS,
  type TimeControlId,
} from "@funstranger/protocol";
import { ChessPanel } from "@/components/chess/chess-panel";
import { buildInitialView, useAiChessGame } from "@/hooks/use-ai-chess";

const featuredTimeControls = [
  TIME_CONTROLS.bullet_1_0,
  TIME_CONTROLS.blitz_3_2,
  TIME_CONTROLS.rapid_10_0,
];

export function HomeChessWorkspace() {
  const [timeControl, setTimeControl] =
    useState<TimeControlId>(DEFAULT_TIME_CONTROL);
  const { ai, startAiGame, playAiMove, resignAiGame, offerAi, flagAiGame } =
    useAiChessGame();
  const preview = useMemo(
    () =>
      buildInitialView("white", timeControl, {
        id: "club-preview",
        clockAt: 0,
      }),
    [timeControl],
  );
  const start = () => startAiGame("club", timeControl, "white");

  return (
    <ChessPanel
      key={ai?.game.id ?? preview.id}
      game={ai?.game ?? preview}
      home
      connected
      partnerGone={false}
      opponentLabel="Computer"
      onMove={(from, to, promotion) => {
        if (!ai) start();
        return playAiMove(from, to, promotion);
      }}
      onResign={resignAiGame}
      onOffer={offerAi}
      onFlag={flagAiGame}
      sidePanel={
        <>
          <div className="club-panel-icon" aria-hidden="true">
            ♞
          </div>
          <h2>Play chess</h2>
          <p className="club-panel-description">
            Pick a time control and make your first move.
          </p>
          <div
            className="club-controls"
            role="group"
            aria-label="Time controls for the next game"
          >
            {featuredTimeControls.map(({ id, label, category }) => (
              <button
                key={id}
                type="button"
                aria-pressed={timeControl === id}
                onClick={() => setTimeControl(id)}
              >
                <b>
                  {id === "blitz_3_2" ? label : label.split("+")[0] + " min"}
                </b>
                <small>{category}</small>
              </button>
            ))}
          </div>
          <button type="button" className="club-primary" onClick={start}>
            {ai?.game.status === "over"
              ? "Play again"
              : ai?.game.moves.length
                ? "Restart game"
                : "New game"}
          </button>
          <Link className="club-secondary" href={`/play?time=${timeControl}#online-games`}>
            Play online or challenge a friend
          </Link>
        </>
      }
    />
  );
}
