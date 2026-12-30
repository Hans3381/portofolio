"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  type ColumnNumber,
  createInitialSnakeState,
  type Direction,
  FOOD_SIZE,
  GRID_COLUMNS,
  GRID_ROWS,
  queueDirection,
  type SnakeGameState,
  stepSnake,
} from "@/lib/snakeGame";

const TICK_INTERVAL_MS = 135;
const UNBLUR_DURATION_MS = 600;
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

export function SnakeGate() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [initiallySkipped] = useState(() => pathname !== "/");
  const [gameState, setGameState] = useState<SnakeGameState>(() =>
    createInitialSnakeState(),
  );
  const [revealStage, setRevealStage] = useState<RevealStage>("playing");
  const touchStartRef = useRef<{ readonly x: number; readonly y: number } | null>(
    null,
  );

  const isEnabled = isHome && !initiallySkipped && revealStage !== "done";

  const handleDirectionInput = useCallback((direction: Direction) => {
    setGameState((prev) => queueDirection(prev, direction));
  }, []);

  useEffect(() => {
    if (!isEnabled || gameState.phase !== "playing") {
      return;
    }

    const intervalId = window.setInterval(() => {
      setGameState((prev) => {
        const next = stepSnake(prev);
        if (prev.phase === "playing" && next.phase === "frozen-fase2") {
          setRevealStage("unblurring");
        }
        return next;
      });
    }, TICK_INTERVAL_MS);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [isEnabled, gameState.phase]);

  useEffect(() => {
    if (!isEnabled || gameState.phase !== "playing") {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      switch (event.key) {
        case "ArrowUp":
        case "w":
        case "W":
          event.preventDefault();
          handleDirectionInput("UP");
          break;
        case "ArrowDown":
        case "s":
        case "S":
          event.preventDefault();
          handleDirectionInput("DOWN");
          break;
        case "ArrowLeft":
        case "a":
        case "A":
          event.preventDefault();
          handleDirectionInput("LEFT");
          break;
        case "ArrowRight":
        case "d":
        case "D":
          event.preventDefault();
          handleDirectionInput("RIGHT");
          break;
        default:
          break;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isEnabled, gameState.phase, handleDirectionInput]);

  useEffect(() => {
    if (!isEnabled) {
      return undefined;
    }

    if (revealStage === "unblurring") {
      const reduceMotion =
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
      const timer = window.setTimeout(
        () => {
          setRevealStage(reduceMotion ? "done" : "sweeping");
        },
        reduceMotion ? 120 : UNBLUR_DURATION_MS,
      );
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
      role="dialog"
      aria-modal="true"
      aria-label="Snake Entry Game"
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

      {/* FigCraft Group 2: 4 columns x 3 rows white rectangles */}
      <div
        aria-hidden="true"
        data-group="Group 2"
        style={{
          transitionProperty: "filter",
          transitionDuration: `${UNBLUR_DURATION_MS}ms`,
          transitionTimingFunction: "linear",
        }}
        className={`pointer-events-none absolute inset-0 ${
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
        onTouchStart={(e) => {
          const touch = e.touches[0];
          if (touch) {
            touchStartRef.current = { x: touch.clientX, y: touch.clientY };
          }
        }}
        onTouchEnd={(e) => {
          const start = touchStartRef.current;
          const touch = e.changedTouches[0];
          touchStartRef.current = null;
          if (!start || !touch) return;
          const dx = touch.clientX - start.x;
          const dy = touch.clientY - start.y;
          if (Math.abs(dx) < 16 && Math.abs(dy) < 16) return;
          if (Math.abs(dx) > Math.abs(dy)) {
            handleDirectionInput(dx > 0 ? "RIGHT" : "LEFT");
          } else {
            handleDirectionInput(dy > 0 ? "DOWN" : "UP");
          }
        }}
        style={{
          left: "25.3%",
          top: "33.91%",
          width: "49.4%",
          height: "32.18%",
        }}
        className={`absolute overflow-hidden rounded-[20px] border-[5px] border-black bg-white shadow-[inset_0_4px_4px_rgba(0,0,0,0.25)] sm:border-[7px] ${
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
          {PLAYFIELD_CELLS.map((cell) => (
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
          ))}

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

          {gameState.phase === "playing" ? (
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
          ) : null}
        </div>
      </div>
    </div>
  );
}
