"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  isHeroReady,
  setGateBlocking,
  subscribeHeroReady,
} from "@/lib/heroReady";
import {
  type ColumnNumber,
  createInitialSnakeState,
  FOOD_SIZE,
  GRID_COLUMNS,
  GRID_ROWS,
  type SnakeGameState,
  stepSnakeAuto,
} from "@/lib/snakeGame";

const TICK_INTERVAL_MS = 120;
const MIN_LOADING_MS = 1800;
const MAX_LOADING_MS = 5000;
const UNBLUR_DURATION_MS = 520;
const FADE_SWEEP_DURATION_MS = 1200;

type RevealStage = "playing" | "unblurring" | "sweeping" | "done";

interface GridTile {
  readonly id: string;
  readonly col: ColumnNumber;
  readonly row: 0 | 1 | 2;
  readonly left: number;
  readonly top: string;
  readonly width: number;
  readonly height: string;
}

const COLUMN_LEFT_PERCENTS: Readonly<Record<ColumnNumber, number>> = {
  1: 0.4,
  2: 25.3,
  3: 50.2,
  4: 75.1,
};

const COLUMN_WIDTH_PERCENT = 24.5;

const ROW_TOP_PERCENTS: readonly [string, string, string] = [
  "0.6%",
  "33.91%",
  "67.22%",
];

const ROW_HEIGHT_PERCENT = "32.18%";

const GRID_TILES: readonly GridTile[] = ([0, 1, 2] as const).flatMap((row) =>
  ([1, 2, 3, 4] as const).map((col) => ({
    id: `tile-${row}-${col}`,
    col,
    row,
    left: COLUMN_LEFT_PERCENTS[col],
    top: ROW_TOP_PERCENTS[row],
    width: COLUMN_WIDTH_PERCENT,
    height: ROW_HEIGHT_PERCENT,
  })),
);

const PLAYFIELD_CELLS: readonly { readonly x: number; readonly y: number }[] =
  Array.from({ length: GRID_ROWS }, (_, y) =>
    Array.from({ length: GRID_COLUMNS }, (_, x) => ({ x, y })),
  ).flat();

// Prebuilt once outside component so React skips diffing 216 dot nodes on every snake tick
const STATIC_DOT_GRID = PLAYFIELD_CELLS.map((cell) => (
  <div
    key={`dot-${cell.x}-${cell.y}`}
    data-testid="playfield-dot"
    style={{
      gridColumnStart: cell.x + 1,
      gridRowStart: cell.y + 1,
    }}
    className="pointer-events-none flex items-center justify-center"
  >
    <span className="h-[3px] w-[3px] rounded-full bg-black/15 sm:h-1 sm:w-1" />
  </div>
));

export function SnakeGate() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [initiallySkipped] = useState(() => pathname !== "/");
  const [gameState, setGameState] = useState<SnakeGameState>(() =>
    createInitialSnakeState(),
  );
  const [revealStage, setRevealStage] = useState<RevealStage>("playing");

  const isEnabled = isHome && !initiallySkipped && revealStage !== "done";
  const isBlockingBehind =
    isEnabled && (revealStage === "playing" || revealStage === "unblurring");

  // Inform Hero WebGL2 renderer to pause heavy per-frame loop while fully covered
  useEffect(() => {
    setGateBlocking(isBlockingBehind);
    return () => {
      setGateBlocking(false);
    };
  }, [isBlockingBehind]);

  // Auto-play snake loop as living decoration while Hero assets & fonts preload
  useEffect(() => {
    if (!isEnabled || revealStage !== "playing") {
      return;
    }

    const intervalId = window.setInterval(() => {
      setGameState((prev) => stepSnakeAuto(prev));
    }, TICK_INTERVAL_MS);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [isEnabled, revealStage]);

  // Async readiness coordinator: wait for Hero WebGL warmup + fonts + min display time (with safety timeout)
  useEffect(() => {
    if (!isEnabled || revealStage !== "playing") {
      return undefined;
    }

    const reduceMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    let heroDone = isHeroReady();
    let fontsDone = false;
    let minDone = false;
    let settled = false;

    const triggerReveal = () => {
      if (settled) return;
      settled = true;
      setRevealStage(reduceMotion ? "done" : "unblurring");
    };

    const tryFinish = () => {
      if (heroDone && fontsDone && minDone) {
        triggerReveal();
      }
    };

    const unsubHero = subscribeHeroReady(() => {
      heroDone = true;
      tryFinish();
    });

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(
        () => {
          fontsDone = true;
          tryFinish();
        },
        () => {
          fontsDone = true;
          tryFinish();
        },
      );
    } else {
      fontsDone = true;
    }

    const minTimer = window.setTimeout(
      () => {
        minDone = true;
        tryFinish();
      },
      reduceMotion ? 160 : MIN_LOADING_MS,
    );

    const safetyTimer = window.setTimeout(triggerReveal, MAX_LOADING_MS);

    tryFinish();

    return () => {
      unsubHero();
      window.clearTimeout(minTimer);
      window.clearTimeout(safetyTimer);
    };
  }, [isEnabled, revealStage]);

  useEffect(() => {
    if (!isEnabled) {
      return undefined;
    }

    if (revealStage === "unblurring") {
      const timer = window.setTimeout(() => {
        setRevealStage("sweeping");
      }, UNBLUR_DURATION_MS);
      return () => {
        window.clearTimeout(timer);
      };
    }

    if (revealStage === "sweeping") {
      const timer = window.setTimeout(() => {
        setRevealStage("done");
      }, FADE_SWEEP_DURATION_MS + 80);
      return () => {
        window.clearTimeout(timer);
      };
    }

    return undefined;
  }, [isEnabled, revealStage]);

  if (!isEnabled) {
    return null;
  }

  const isBlurred = revealStage === "playing";
  const isSweeping = revealStage === "sweeping";

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      data-phase={gameState.phase}
      data-reveal-stage={revealStage}
      data-foods-eaten={gameState.foodsEaten}
      className={`fixed inset-0 z-50 overflow-hidden ${
        isSweeping ? "pointer-events-none" : "bg-[#292F36]"
      }`}
    >
      {/* Fade & Sweep shutter unveiling the Hero stage left-to-right */}
      {isSweeping ? (
        <>
          <div
            aria-hidden="true"
            data-testid="gate-fade-sweep-veil"
            className="gate-fade-sweep-veil pointer-events-none fixed inset-0 z-20 bg-[#030304]"
          />
          <div
            aria-hidden="true"
            className="gate-sweep-beam pointer-events-none fixed inset-0 z-30"
          >
            <div className="absolute inset-y-0 -left-32 w-32 bg-gradient-to-r from-transparent via-[#4ECDC4]/18 to-[#4ECDC4]/45" />
            <div className="absolute inset-y-0 left-0 w-[2px] bg-gradient-to-b from-transparent via-[#4ECDC4] to-transparent shadow-[0_0_24px_rgba(78,205,196,0.75)]" />
          </div>
        </>
      ) : null}

      {/* FigCraft Group 2: 4 columns x 3 rows white rectangles (isolated GPU layer so snake ticks don't re-blur) */}
      <div
        aria-hidden="true"
        data-group="Group 2"
        style={{
          transform: "translateZ(0)",
          willChange: "filter",
          transitionProperty: "filter",
          transitionDuration: `${UNBLUR_DURATION_MS}ms`,
          transitionTimingFunction: "linear",
        }}
        className={`pointer-events-none absolute inset-0 contain-strict ${
          isSweeping
            ? "gate-board-fade-out z-20"
            : isBlurred
              ? "blur-[10px]"
              : "blur-0"
        }`}
      >
        {GRID_TILES.map((tile) => (
          <div
            key={tile.id}
            data-col={tile.col}
            data-row={tile.row}
            style={{
              left: `${tile.left}%`,
              top: tile.top,
              width: `${tile.width}%`,
              height: tile.height,
            }}
            className="absolute rounded-[20px] bg-white"
          />
        ))}
      </div>

      {/* FigCraft Group 3: exact bounds of the 2 middle rectangles (col 2 & col 3, row 1) */}
      <div
        data-group="Group 3"
        aria-hidden="true"
        style={{
          left: "25.3%",
          top: "33.91%",
          width: "49.4%",
          height: "32.18%",
        }}
        className={`pointer-events-none absolute overflow-hidden rounded-[20px] border-[5px] border-black bg-white shadow-[inset_0_4px_4px_rgba(0,0,0,0.25)] sm:border-[7px] ${
          isSweeping ? "gate-board-fade-out z-20" : "z-10"
        }`}
      >
        <div
          className="relative grid h-full w-full p-2 sm:p-3"
          style={{
            gridTemplateColumns: `repeat(${GRID_COLUMNS}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${GRID_ROWS}, minmax(0, 1fr))`,
            gap: "2px",
          }}
        >
          {/* Subtle dot-dot grid markers inside snake area */}
          {STATIC_DOT_GRID}

          {gameState.snake.map((segment, idx) => (
            <div
              key={`seg-${idx}`}
              data-testid={idx === 0 ? "snake-head" : undefined}
              style={{
                gridColumnStart: segment.x + 1,
                gridRowStart: segment.y + 1,
              }}
              className="z-10 rounded-[7px] border-2 border-black bg-[#4ECDC4] shadow-[inset_4px_-4px_3px_rgba(0,0,0,0.22)]"
            />
          ))}

          <div
            data-testid="snake-food"
            style={{
              gridColumn: `${gameState.food.x + 1} / span ${FOOD_SIZE}`,
              gridRow: `${gameState.food.y + 1} / span ${FOOD_SIZE}`,
            }}
            className="z-10 flex items-center justify-center rounded-[10px] border-2 border-black bg-[#4ECDC4]"
          >
            <span
              aria-hidden="true"
              className="select-none text-2xl leading-none sm:text-4xl md:text-5xl"
            >
              🗿
            </span>
          </div>
        </div>
      </div>

      {/* Sharp animated Loading... text below the snake board */}
      <div
        style={{ top: "68.5%" }}
        className={`pointer-events-none absolute inset-x-0 z-20 flex items-center justify-center ${
          isSweeping ? "gate-board-fade-out" : ""
        }`}
      >
        <p className="mt-5 font-mono text-sm font-semibold tracking-[0.28em] text-[#030304] uppercase sm:text-base">
          Loading
          <span aria-hidden="true" className="ml-1 inline-flex">
            <span className="loading-dot">.</span>
            <span className="loading-dot loading-dot-2">.</span>
            <span className="loading-dot loading-dot-3">.</span>
          </span>
        </p>
      </div>
    </div>
  );
}
