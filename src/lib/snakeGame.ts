export type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";

export type GamePhase = "playing" | "frozen-fase2" | "unlocked";

export interface GridPoint {
  readonly x: number;
  readonly y: number;
}

export interface SnakeGameState {
  readonly phase: GamePhase;
  readonly snake: readonly [GridPoint, ...GridPoint[]];
  readonly direction: Direction;
  readonly queuedDirection: Direction;
  readonly food: GridPoint;
  readonly foodsEaten: number;
  readonly ticks: number;
}

export const GRID_COLUMNS = 24;
export const GRID_ROWS = 9;
export const FOOD_SIZE = 3;
export const TARGET_FOOD_COUNT = 3;

export const INITIAL_SNAKE: readonly [GridPoint, ...GridPoint[]] = [
  { x: 4, y: 7 },
  { x: 3, y: 7 },
  { x: 2, y: 7 },
  { x: 1, y: 7 },
];

export const INITIAL_FOOD: GridPoint = { x: 21, y: 6 };

export type ColumnNumber = 1 | 2 | 3 | 4;

export const WAVE_COLUMN_DURATION_MS = 2100;
export const WAVE_COLUMN_STAGGER_MS = 700;
export const WAVE_TOTAL_DURATION_MS =
  WAVE_COLUMN_STAGGER_MS * 3 + WAVE_COLUMN_DURATION_MS;

export const WAVE_SEQUENCE: readonly (readonly ColumnNumber[])[] = [
  [],
  [1],
  [1, 2],
  [1, 2, 3],
  [2, 3, 4],
  [3, 4],
  [4],
  [],
];

export interface ColumnVisualState {
  readonly widthRatio: number;
  readonly opacity: number;
}

export function getColumnDelayMs(column: ColumnNumber): number {
  return (column - 1) * WAVE_COLUMN_STAGGER_MS;
}

export function getActiveColumnsAtElapsedMs(
  elapsedMs: number,
): readonly ColumnNumber[] {
  if (elapsedMs <= 0 || elapsedMs >= WAVE_TOTAL_DURATION_MS) {
    return [];
  }
  const active: ColumnNumber[] = [];
  for (const col of [1, 2, 3, 4] as const) {
    const start = getColumnDelayMs(col);
    const end = start + WAVE_COLUMN_DURATION_MS;
    if (elapsedMs > start && elapsedMs < end) {
      active.push(col);
    }
  }
  return active;
}

export function getLinearColumnState(
  column: ColumnNumber,
  elapsedMs: number,
): ColumnVisualState {
  const start = getColumnDelayMs(column);
  const raw = (elapsedMs - start) / WAVE_COLUMN_DURATION_MS;
  const clamped = Math.max(0, Math.min(1, raw));
  const remaining = 1 - clamped;
  return {
    widthRatio: remaining,
    opacity: remaining,
  };
}

export function isOppositeDirection(a: Direction, b: Direction): boolean {
  return (
    (a === "UP" && b === "DOWN") ||
    (a === "DOWN" && b === "UP") ||
    (a === "LEFT" && b === "RIGHT") ||
    (a === "RIGHT" && b === "LEFT")
  );
}

export function createInitialSnakeState(): SnakeGameState {
  return {
    phase: "playing",
    snake: INITIAL_SNAKE,
    direction: "RIGHT",
    queuedDirection: "RIGHT",
    food: INITIAL_FOOD,
    foodsEaten: 0,
    ticks: 0,
  };
}

export function queueDirection(
  state: SnakeGameState,
  nextDirection: Direction,
): SnakeGameState {
  if (state.phase !== "playing") {
    return state;
  }
  if (
    nextDirection === state.direction ||
    isOppositeDirection(state.direction, nextDirection)
  ) {
    return state;
  }
  return {
    ...state,
    queuedDirection: nextDirection,
  };
}

export function isPointInFood(point: GridPoint, food: GridPoint): boolean {
  return (
    point.x >= food.x &&
    point.x < food.x + FOOD_SIZE &&
    point.y >= food.y &&
    point.y < food.y + FOOD_SIZE
  );
}

export function spawnFood(
  occupied: readonly GridPoint[],
  randomFn: () => number = Math.random,
): GridPoint {
  const occupiedKeys = new Set(occupied.map((pt) => `${pt.x},${pt.y}`));
  const candidates: GridPoint[] = [];

  for (let y = 0; y <= GRID_ROWS - FOOD_SIZE; y += 1) {
    for (let x = 0; x <= GRID_COLUMNS - FOOD_SIZE; x += 1) {
      let overlaps = false;
      for (let dy = 0; dy < FOOD_SIZE && !overlaps; dy += 1) {
        for (let dx = 0; dx < FOOD_SIZE; dx += 1) {
          if (occupiedKeys.has(`${x + dx},${y + dy}`)) {
            overlaps = true;
            break;
          }
        }
      }
      if (!overlaps) {
        candidates.push({ x, y });
      }
    }
  }

  if (candidates.length === 0) {
    return INITIAL_FOOD;
  }

  const rawIndex = Math.floor(randomFn() * candidates.length);
  const clampedIndex = Math.max(0, Math.min(candidates.length - 1, rawIndex));
  return candidates[clampedIndex] ?? INITIAL_FOOD;
}

function advanceHead(head: GridPoint, direction: Direction): GridPoint {
  switch (direction) {
    case "UP":
      return { x: head.x, y: (head.y - 1 + GRID_ROWS) % GRID_ROWS };
    case "DOWN":
      return { x: head.x, y: (head.y + 1) % GRID_ROWS };
    case "LEFT":
      return { x: (head.x - 1 + GRID_COLUMNS) % GRID_COLUMNS, y: head.y };
    case "RIGHT":
      return { x: (head.x + 1) % GRID_COLUMNS, y: head.y };
    default: {
      const exhaustive: never = direction;
      throw new Error(`Unhandled direction: ${String(exhaustive)}`);
    }
  }
}

export function stepSnake(
  state: SnakeGameState,
  randomFn: () => number = Math.random,
): SnakeGameState {
  if (state.phase !== "playing") {
    return state;
  }

  const activeDirection = isOppositeDirection(
    state.direction,
    state.queuedDirection,
  )
    ? state.direction
    : state.queuedDirection;

  const nextHead = advanceHead(state.snake[0], activeDirection);
  const eatingFood = isPointInFood(nextHead, state.food);

  const bodyToCheck = eatingFood
    ? state.snake
    : state.snake.slice(0, state.snake.length - 1);

  const hitsSelf = bodyToCheck.some(
    (segment) => segment.x === nextHead.x && segment.y === nextHead.y,
  );

  if (hitsSelf) {
    return {
      ...createInitialSnakeState(),
      ticks: state.ticks + 1,
    };
  }

  const nextSnake: readonly [GridPoint, ...GridPoint[]] = eatingFood
    ? [nextHead, ...state.snake]
    : [nextHead, ...state.snake.slice(0, state.snake.length - 1)];

  if (!eatingFood) {
    return {
      ...state,
      snake: nextSnake,
      direction: activeDirection,
      ticks: state.ticks + 1,
    };
  }

  const nextFoodsEaten = state.foodsEaten + 1;
  if (nextFoodsEaten >= TARGET_FOOD_COUNT) {
    return {
      ...state,
      phase: "frozen-fase2",
      snake: nextSnake,
      direction: activeDirection,
      foodsEaten: nextFoodsEaten,
      ticks: state.ticks + 1,
    };
  }

  return {
    ...state,
    snake: nextSnake,
    direction: activeDirection,
    food: spawnFood(nextSnake, randomFn),
    foodsEaten: nextFoodsEaten,
    ticks: state.ticks + 1,
  };
}

const ALL_DIRECTIONS: readonly Direction[] = ["UP", "DOWN", "LEFT", "RIGHT"];

function toroidalDistance(a: number, b: number, size: number): number {
  const diff = Math.abs(a - b);
  return Math.min(diff, size - diff);
}

function distanceToFood(point: GridPoint, food: GridPoint): number {
  let best = Number.POSITIVE_INFINITY;
  for (let dy = 0; dy < FOOD_SIZE; dy += 1) {
    for (let dx = 0; dx < FOOD_SIZE; dx += 1) {
      const dist =
        toroidalDistance(point.x, food.x + dx, GRID_COLUMNS) +
        toroidalDistance(point.y, food.y + dy, GRID_ROWS);
      if (dist < best) {
        best = dist;
      }
    }
  }
  return best;
}

export function chooseAutoDirection(state: SnakeGameState): Direction {
  const head = state.snake[0];
  const validDirections = ALL_DIRECTIONS.filter(
    (dir) => !isOppositeDirection(state.direction, dir),
  );

  let bestDirection: Direction = state.direction;
  let bestScore = Number.POSITIVE_INFINITY;

  for (const dir of validDirections) {
    const nextHead = advanceHead(head, dir);
    const eating = isPointInFood(nextHead, state.food);
    const bodyToCheck = eating
      ? state.snake
      : state.snake.slice(0, state.snake.length - 1);
    const hitsSelf = bodyToCheck.some(
      (segment) => segment.x === nextHead.x && segment.y === nextHead.y,
    );

    if (hitsSelf) continue;

    // Slight preference to keep moving straight on ties for smooth AI motion
    const turnPenalty = dir === state.direction ? 0 : 0.05;
    const score = distanceToFood(nextHead, state.food) + turnPenalty;
    if (score < bestScore) {
      bestScore = score;
      bestDirection = dir;
    }
  }

  return bestDirection;
}

export function stepSnakeAuto(
  state: SnakeGameState,
  randomFn: () => number = Math.random,
): SnakeGameState {
  if (state.phase !== "playing") {
    return state;
  }

  const autoDir = chooseAutoDirection(state);
  const head = state.snake[0];
  const nextHead = advanceHead(head, autoDir);
  const eatingFood = isPointInFood(nextHead, state.food);
  const bodyToCheck = eatingFood
    ? state.snake
    : state.snake.slice(0, state.snake.length - 1);

  const hitsSelf = bodyToCheck.some(
    (segment) => segment.x === nextHead.x && segment.y === nextHead.y,
  );

  if (hitsSelf) {
    return {
      ...createInitialSnakeState(),
      ticks: state.ticks + 1,
    };
  }

  // Keep snake length bounded gently during extended loading so it never crowds the board
  const maxLength = 14;
  const grownSnake: readonly [GridPoint, ...GridPoint[]] = eatingFood
    ? [nextHead, ...state.snake]
    : [nextHead, ...state.snake.slice(0, state.snake.length - 1)];
  const trimmedSnake: readonly [GridPoint, ...GridPoint[]] =
    grownSnake.length > maxLength
      ? [grownSnake[0], ...grownSnake.slice(1, maxLength)]
      : grownSnake;

  if (!eatingFood) {
    return {
      ...state,
      snake: trimmedSnake,
      direction: autoDir,
      queuedDirection: autoDir,
      ticks: state.ticks + 1,
    };
  }

  return {
    ...state,
    snake: trimmedSnake,
    direction: autoDir,
    queuedDirection: autoDir,
    food: spawnFood(trimmedSnake, randomFn),
    foodsEaten: state.foodsEaten + 1,
    ticks: state.ticks + 1,
  };
}
