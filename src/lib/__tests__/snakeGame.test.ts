import { describe, expect, it } from "vitest";
import {
  chooseAutoDirection,
  createInitialSnakeState,
  getActiveColumnsAtElapsedMs,
  getLinearColumnState,
  GRID_COLUMNS,
  queueDirection,
  spawnFood,
  stepSnake,
  stepSnakeAuto,
  TARGET_FOOD_COUNT,
  WAVE_TOTAL_DURATION_MS,
} from "@/lib/snakeGame";

describe("snakeGame engine", () => {
  it("initializes with 4 segments, 0 foods eaten, and playing phase", () => {
    const state = createInitialSnakeState();
    expect(state.phase).toBe("playing");
    expect(state.snake).toHaveLength(4);
    expect(state.foodsEaten).toBe(0);
    expect(TARGET_FOOD_COUNT).toBe(3);
  });

  it("ignores opposite 180-degree direction turns", () => {
    const initial = createInitialSnakeState();
    const reversed = queueDirection(initial, "LEFT");
    expect(reversed.queuedDirection).toBe("RIGHT");

    const turned = queueDirection(initial, "UP");
    expect(turned.queuedDirection).toBe("UP");
  });

  it("wraps across grid edges smoothly", () => {
    const state = {
      ...createInitialSnakeState(),
      snake: [
        { x: GRID_COLUMNS - 1, y: 2 },
        { x: GRID_COLUMNS - 2, y: 2 },
        { x: GRID_COLUMNS - 3, y: 2 },
        { x: GRID_COLUMNS - 4, y: 2 },
      ] as const,
      food: { x: 0, y: 0 },
    };

    const next = stepSnake(state);
    expect(next.snake[0]).toEqual({ x: 0, y: 2 });
    expect(next.phase).toBe("playing");
  });

  it("freezes and transitions to frozen-fase2 on the 3rd food eaten", () => {
    let state = {
      ...createInitialSnakeState(),
      food: { x: 5, y: 7 },
    };

    state = stepSnake(state, () => 0);
    expect(state.foodsEaten).toBe(1);
    expect(state.phase).toBe("playing");
    expect(state.snake).toHaveLength(5);

    state = {
      ...state,
      food: { x: 6, y: 7 },
    };
    state = stepSnake(state, () => 0);
    expect(state.foodsEaten).toBe(2);
    expect(state.phase).toBe("playing");
    expect(state.snake).toHaveLength(6);

    state = {
      ...state,
      food: { x: 7, y: 7 },
    };
    const frozenState = stepSnake(state, () => 0);
    expect(frozenState.foodsEaten).toBe(3);
    expect(frozenState.phase).toBe("frozen-fase2");
    expect(frozenState.snake).toHaveLength(7);

    const afterFreezeTick = stepSnake(frozenState, () => 0);
    expect(afterFreezeTick).toEqual(frozenState);
  });

  it("spawns food on an unoccupied cell", () => {
    const initial = createInitialSnakeState();
    const spawned = spawnFood(initial.snake, () => 0.5);
    const overlapsSnake = initial.snake.some(
      (segment) => segment.x === spawned.x && segment.y === spawned.y,
    );
    expect(overlapsSnake).toBe(false);
  });

  it("follows the continuous linear 0 > 1 > 1,2 > 1,2,3 > 2,3,4 > 3,4 > 4 > 0 left-to-right wave", () => {
    expect(getActiveColumnsAtElapsedMs(0)).toEqual([]);
    expect(getActiveColumnsAtElapsedMs(350)).toEqual([1]);
    expect(getActiveColumnsAtElapsedMs(1050)).toEqual([1, 2]);
    expect(getActiveColumnsAtElapsedMs(1750)).toEqual([1, 2, 3]);
    expect(getActiveColumnsAtElapsedMs(2450)).toEqual([2, 3, 4]);
    expect(getActiveColumnsAtElapsedMs(3150)).toEqual([3, 4]);
    expect(getActiveColumnsAtElapsedMs(3850)).toEqual([4]);
    expect(getActiveColumnsAtElapsedMs(WAVE_TOTAL_DURATION_MS)).toEqual([]);

    expect(getLinearColumnState(1, 0)).toEqual({ widthRatio: 1, opacity: 1 });
    expect(getLinearColumnState(1, 1050).widthRatio).toBeCloseTo(0.5, 2);
    expect(getLinearColumnState(1, 2100)).toEqual({ widthRatio: 0, opacity: 0 });
    expect(getLinearColumnState(4, WAVE_TOTAL_DURATION_MS)).toEqual({
      widthRatio: 0,
      opacity: 0,
    });
  });

  it("auto-plays safely toward food without freezing during loading", () => {
    let state = {
      ...createInitialSnakeState(),
      food: { x: 6, y: 6 },
    };

    expect(chooseAutoDirection(state)).toBe("RIGHT");

    for (let i = 0; i < 40; i += 1) {
      state = stepSnakeAuto(state, () => 0.25);
      expect(state.phase).toBe("playing");
    }

    expect(state.foodsEaten).toBeGreaterThanOrEqual(1);
    expect(state.snake.length).toBeLessThanOrEqual(14);
  });
});
