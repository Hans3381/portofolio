"use client";

import type { Easing, TargetAndTransition, Transition } from "motion/react";
import { motion, MotionConfig } from "motion/react";
import type { CSSProperties } from "react";
import { useEffect, useMemo, useRef, useState } from "react";

export type BlurTextEffect = "blur" | "zoom" | "tilt" | "focus" | "drift";
export type BlurTextAnimateBy = "words" | "letters";
export type BlurTextDirection = "top" | "bottom" | "left" | "right";
export type BlurTextStaggerFrom = "start" | "center" | "end" | "random";
export type BlurTextTrigger = "view" | "load" | "hover" | "click";

export interface BlurTextProps {
  readonly text?: string;
  readonly delay?: number;
  readonly className?: string;
  readonly animateBy?: BlurTextAnimateBy;
  readonly direction?: BlurTextDirection;
  readonly threshold?: number;
  readonly rootMargin?: string;
  readonly animationFrom?: TargetAndTransition;
  readonly animationTo?: readonly TargetAndTransition[];
  readonly easing?: Easing | Easing[];
  readonly onAnimationComplete?: () => void;
  readonly stepDuration?: number;
  readonly blur?: number;
  readonly distance?: number;
  readonly effect?: BlurTextEffect;
  readonly staggerFrom?: BlurTextStaggerFrom;
  readonly trigger?: BlurTextTrigger;
  readonly loop?: boolean;
  readonly loopDelay?: number;
  readonly color?: string;
  readonly fromColor?: string;
  readonly focusOnHover?: boolean;
}

type BlurTextPhase = "from" | "in" | "rest" | "out";

interface EffectDefinition {
  readonly from: TargetAndTransition;
  readonly steps: readonly TargetAndTransition[];
  readonly exit: TargetAndTransition;
  readonly times: number[];
  readonly fade: Easing;
  readonly bounce: number | null;
  readonly settle: number;
  readonly origin?: Pick<CSSProperties, "transformOrigin"> & {
    readonly originX: number;
    readonly originY: number;
  };
  readonly exitEase: Easing;
}

interface TextPiece {
  readonly word: number;
  readonly content: string;
  readonly key: string;
}

const AXES: Readonly<Record<BlurTextDirection, readonly ["x" | "y", 1 | -1]>> =
  {
    top: ["y", -1],
    bottom: ["y", 1],
    left: ["x", -1],
    right: ["x", 1],
  };

const EASE_OUT: [number, number, number, number] = [0.33, 1, 0.68, 1];
const EASE_IN_OUT: [number, number, number, number] = [0.65, 0, 0.35, 1];
const EASE_IN: [number, number, number, number] = [0.55, 0, 0.9, 0.45];
const CSS_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const MOVE_KEYS = ["x", "y", "scale", "rotateX", "rotateY", "skewX"] as const;
const INSTANT: Transition = { duration: 0 };

const SR_ONLY: CSSProperties = {
  position: "absolute",
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  border: 0,
  userSelect: "none",
};

const PIECE_STYLE: CSSProperties = {
  display: "inline-block",
  willChange: "transform, filter, opacity",
};

const WORD_STYLE: CSSProperties = { display: "inline-flex" };

const blurTo = (px: number): string => `blur(${Math.max(0, px)}px)`;

const buildEffect = (
  effect: BlurTextEffect,
  direction: BlurTextDirection,
  blur: number,
  distance: number,
): EffectDefinition => {
  const [axis, sign] = AXES[direction] ?? AXES.top;
  const b = Math.max(0, blur);
  const d = distance;

  if (effect === "zoom") {
    return {
      from: {
        filter: blurTo(b * 1.2),
        opacity: 0,
        scale: 1.4,
        [axis]: sign * d * 0.35,
      },
      steps: [
        {
          filter: blurTo(b * 0.2),
          opacity: 0.9,
          scale: 0.97,
          [axis]: -sign * d * 0.03,
        },
        { filter: blurTo(0), opacity: 1, scale: 1, [axis]: 0 },
      ],
      exit: {
        filter: blurTo(b),
        opacity: 0,
        scale: 0.82,
        [axis]: -sign * d * 0.2,
      },
      times: [0, 0.6, 1],
      fade: EASE_OUT,
      bounce: 0.25,
      settle: 0.5,
      exitEase: EASE_IN,
    };
  }

  if (effect === "tilt") {
    const rotate = axis === "y" ? "rotateX" : "rotateY";
    const lean = axis === "y" ? -sign : sign;
    return {
      from: {
        filter: blurTo(b),
        opacity: 0,
        [rotate]: lean * 55,
        [axis]: sign * d * 0.5,
        transformPerspective: 600,
      },
      steps: [
        {
          filter: blurTo(b * 0.15),
          opacity: 0.95,
          [rotate]: -lean * 8,
          [axis]: -sign * d * 0.04,
          transformPerspective: 600,
        },
        {
          filter: blurTo(0),
          opacity: 1,
          [rotate]: 0,
          [axis]: 0,
          transformPerspective: 600,
        },
      ],
      exit: {
        filter: blurTo(b),
        opacity: 0,
        [rotate]: -lean * 40,
        [axis]: -sign * d * 0.3,
        transformPerspective: 600,
      },
      times: [0, 0.6, 1],
      fade: EASE_OUT,
      bounce: 0.3,
      settle: 0.8,
      origin: {
        originX: axis === "x" ? (sign < 0 ? 0 : 1) : 0.5,
        originY: axis === "y" ? (sign < 0 ? 0 : 1) : 0.5,
      },
      exitEase: EASE_IN,
    };
  }

  if (effect === "focus") {
    const soft: TargetAndTransition = {
      filter: blurTo(b * 1.4),
      opacity: 0.32,
      scale: 1.12,
    };
    return {
      from: soft,
      steps: [
        { filter: blurTo(b * 0.1), opacity: 0.95, scale: 0.995 },
        { filter: blurTo(0), opacity: 1, scale: 1 },
      ],
      exit: soft,
      times: [0, 0.72, 1],
      fade: EASE_IN_OUT,
      bounce: null,
      settle: 1,
      exitEase: EASE_IN_OUT,
    };
  }

  if (effect === "drift") {
    const h = direction === "right" ? 1 : -1;
    const v = axis === "y" ? sign : 0;
    return {
      from: {
        filter: blurTo(b),
        opacity: 0,
        x: h * d * 1.6,
        y: v * d * 0.3,
        skewX: h * 28,
      },
      steps: [
        {
          filter: blurTo(b * 0.15),
          opacity: 0.95,
          x: -h * d * 0.06,
          y: 0,
          skewX: -h * 7,
        },
        { filter: blurTo(0), opacity: 1, x: 0, y: 0, skewX: 0 },
      ],
      exit: {
        filter: blurTo(b),
        opacity: 0,
        x: -h * d * 1.2,
        y: -v * d * 0.2,
        skewX: h * 20,
      },
      times: [0, 0.62, 1],
      fade: EASE_OUT,
      bounce: 0.3,
      settle: 0.55,
      exitEase: EASE_IN,
    };
  }

  return {
    from: { filter: blurTo(b), opacity: 0, [axis]: sign * d },
    steps: [
      { filter: blurTo(b / 2), opacity: 0.5, [axis]: (-sign * d) / 10 },
      { filter: blurTo(0), opacity: 1, [axis]: 0 },
    ],
    exit: { filter: blurTo(b), opacity: 0, [axis]: -sign * d * 0.6 },
    times: [0, 0.5, 1],
    fade: "linear",
    bounce: 0.35,
    settle: 0.5,
    exitEase: EASE_IN,
  };
};

const buildKeyframes = (
  from: TargetAndTransition,
  steps: readonly TargetAndTransition[],
): TargetAndTransition => {
  const fromRecord = from as Record<string, unknown>;
  const stepRecords = steps as readonly Record<string, unknown>[];
  const keys = new Set([
    ...Object.keys(fromRecord),
    ...stepRecords.flatMap((step) => Object.keys(step)),
  ]);

  const keyframes: Record<string, unknown[]> = {};
  keys.forEach((key) => {
    keyframes[key] = [fromRecord[key], ...stepRecords.map((step) => step[key])];
  });
  return keyframes as TargetAndTransition;
};

const buildRanks = (
  count: number,
  staggerFrom: BlurTextStaggerFrom,
  seedText: string,
): number[] => {
  const ranks = Array.from({ length: count }, (_, i) => i);
  if (staggerFrom === "end") return ranks.map((i) => count - 1 - i);
  if (staggerFrom === "center") {
    const mid = (count - 1) / 2;
    const offset = count % 2 === 0 ? 0.5 : 0;
    return ranks.map((i) => Math.abs(i - mid) - offset);
  }
  if (staggerFrom === "random") {
    let seed = 2166136261;
    for (let i = 0; i < seedText.length; i += 1) {
      seed = Math.imul(seed ^ seedText.charCodeAt(i), 16777619) >>> 0;
    }
    const next = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const order = ranks.slice();
    for (let i = order.length - 1; i > 0; i -= 1) {
      const j = Math.floor(next() * (i + 1));
      const tmp = order[i];
      order[i] = order[j] ?? 0;
      order[j] = tmp ?? 0;
    }
    order.forEach((piece, rank) => {
      ranks[piece] = rank;
    });
  }
  return ranks;
};

const startPhase = (trigger: BlurTextTrigger): BlurTextPhase =>
  trigger === "load"
    ? "in"
    : trigger === "hover" || trigger === "click"
      ? "rest"
      : "from";

export default function BlurText({
  text = "",
  delay = 200,
  className = "",
  animateBy = "words",
  direction = "top",
  threshold = 0.1,
  rootMargin = "0px",
  animationFrom,
  animationTo,
  easing,
  onAnimationComplete,
  stepDuration = 0.35,
  blur = 10,
  distance = 50,
  effect = "blur",
  staggerFrom = "start",
  trigger = "view",
  loop = false,
  loopDelay = 2,
  color,
  fromColor,
  focusOnHover = false,
}: BlurTextProps) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const [phase, setPhase] = useState<BlurTextPhase>(() => startPhase(trigger));
  const [firstPhase] = useState<BlurTextPhase>(() => startPhase(trigger));
  const [focusWord, setFocusWord] = useState(-1);
  const settledRef = useRef(firstPhase === "rest");
  const completeRef = useRef(onAnimationComplete);

  useEffect(() => {
    completeRef.current = onAnimationComplete;
  }, [onAnimationComplete]);

  const fx = useMemo(
    () => buildEffect(effect, direction, blur, distance),
    [effect, direction, blur, distance],
  );

  const custom = Boolean(animationFrom || animationTo || easing);
  const fromSnapshot = animationFrom ?? fx.from;
  const toSnapshots = animationTo ?? fx.steps;
  const exitSnapshot = animationFrom ?? fx.exit;
  const restSnapshot = useMemo<TargetAndTransition>(
    () => toSnapshots[toSnapshots.length - 1] ?? fx.steps[1] ?? {},
    [toSnapshots, fx.steps],
  );
  const animateKeyframes = useMemo(
    () => buildKeyframes(fromSnapshot, custom ? toSnapshots : [restSnapshot]),
    [fromSnapshot, toSnapshots, restSnapshot, custom],
  );

  const stepCount = toSnapshots.length + 1;
  const totalDuration = stepDuration * (stepCount - 1);
  const times = animationTo
    ? Array.from({ length: stepCount }, (_, i) =>
        stepCount === 1 ? 0 : i / (stepCount - 1),
      )
    : fx.times;
  const stagger = Math.max(0, delay) / 1000;
  const exitDuration = stepDuration * 1.3;
  const exitStagger = stagger * 0.4;

  const words = useMemo(() => text.split(" "), [text]);

  const pieces = useMemo<readonly TextPiece[]>(() => {
    const list: TextPiece[] = [];
    words.forEach((word, w) => {
      const isLast = w === words.length - 1;
      if (animateBy === "words") {
        list.push({
          word: w,
          content: isLast ? word : `${word}\u00A0`,
          key: `word-${w}`,
        });
        return;
      }
      Array.from(word).forEach((char, c) =>
        list.push({ word: w, content: char, key: `char-${w}-${c}` }),
      );
      if (!isLast) list.push({ word: w, content: "\u00A0", key: `space-${w}` });
    });
    return list;
  }, [words, animateBy]);

  const groups = useMemo<number[][]>(() => {
    const list = words.map<number[]>(() => []);
    pieces.forEach((piece, index) => {
      list[piece.word]?.push(index);
    });
    return list;
  }, [words, pieces]);

  const ranks = useMemo(
    () => buildRanks(pieces.length, staggerFrom, text),
    [pieces.length, staggerFrom, text],
  );
  const maxRank = ranks.reduce((max, rank) => Math.max(max, rank), 0);
  const inTotal =
    (totalDuration * (custom ? 1 : Math.max(1, fx.settle * 2.2)) +
      maxRank * stagger) *
    1000;
  const outTotal = (exitDuration + maxRank * exitStagger) * 1000;

  useEffect(() => {
    if (phase !== "from") return undefined;
    if (trigger === "load") {
      const frame = window.requestAnimationFrame(() => setPhase("in"));
      return () => window.cancelAnimationFrame(frame);
    }
    if (trigger === "hover" || trigger === "click") {
      const frame = window.requestAnimationFrame(() => setPhase("rest"));
      return () => window.cancelAnimationFrame(frame);
    }
    const element = ref.current;
    if (!element) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setPhase((current) => (current === "from" ? "in" : current));
          observer.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [phase, trigger, threshold, rootMargin]);

  useEffect(() => {
    let timer = 0;
    if (phase === "in") {
      settledRef.current = false;
      timer = window.setTimeout(() => {
        settledRef.current = true;
        completeRef.current?.();
        if (loop) {
          timer = window.setTimeout(
            () => setPhase("out"),
            Math.max(0, loopDelay) * 1000,
          );
        }
      }, inTotal);
    } else if (phase === "rest") {
      settledRef.current = true;
      if (loop) {
        timer = window.setTimeout(
          () => setPhase("out"),
          Math.max(0, loopDelay) * 1000,
        );
      }
    } else if (phase === "out") {
      settledRef.current = false;
      timer = window.setTimeout(() => setPhase("in"), outTotal);
    }
    return () => window.clearTimeout(timer);
  }, [phase, loop, loopDelay, inTotal, outTotal]);

  const replay = () => {
    if (phase === "out" || phase === "from") return;
    setPhase("out");
  };

  const handleEnter = () => {
    if (settledRef.current) replay();
  };

  const inTransition = (rank: number): Transition => {
    const delayed = rank * stagger;
    if (custom) {
      return {
        duration: totalDuration,
        times,
        delay: delayed,
        ease: easing ?? "linear",
      };
    }
    const transition: Record<string, unknown> = {
      duration: totalDuration,
      delay: delayed,
      ease: fx.fade,
    };
    if (fx.bounce === null) return transition as Transition;
    const move = {
      type: "spring",
      visualDuration: totalDuration * fx.settle,
      bounce: fx.bounce,
      delay: delayed,
    };
    MOVE_KEYS.forEach((key) => {
      if (key in fromSnapshot) transition[key] = move;
    });
    return transition as Transition;
  };

  const target =
    phase === "in"
      ? animateKeyframes
      : phase === "out"
        ? exitSnapshot
        : phase === "rest"
          ? restSnapshot
          : fromSnapshot;
  const tinted = Boolean(fromColor) && (phase === "from" || phase === "out");
  const dim = Math.min(6, Math.max(2, blur * 0.3));
  const pieceBaseStyle =
    fx.origin && !custom
      ? {
          ...PIECE_STYLE,
          transformOrigin: `${fx.origin.originX * 100}% ${fx.origin.originY * 100}%`,
        }
      : PIECE_STYLE;

  const renderPiece = (index: number) => {
    const piece = pieces[index];
    const rank = ranks[index] ?? 0;
    if (!piece) return null;

    const transition: Transition =
      phase === "in"
        ? inTransition(rank)
        : phase === "out"
          ? {
              duration: exitDuration,
              ease: fx.exitEase,
              delay: rank * exitStagger,
            }
          : INSTANT;

    const style: CSSProperties = fromColor
      ? {
          ...pieceBaseStyle,
          color: tinted ? fromColor : undefined,
          transition:
            phase === "in"
              ? `color ${totalDuration * 0.9}s ${CSS_EASE} ${rank * stagger}s`
              : phase === "out"
                ? `color ${exitDuration}s ${CSS_EASE} ${rank * exitStagger}s`
                : "none",
        }
      : pieceBaseStyle;

    return (
      <motion.span
        aria-hidden="true"
        key={piece.key}
        style={style}
        initial={firstPhase === "rest" ? false : fromSnapshot}
        animate={target}
        transition={transition}
      >
        {piece.content}
      </motion.span>
    );
  };

  const wordStyle = (w: number): CSSProperties => {
    if (!focusOnHover) return WORD_STYLE;
    const dimmed = focusWord !== -1 && focusWord !== w;
    return {
      ...WORD_STYLE,
      filter: dimmed ? `blur(${dim}px)` : "blur(0px)",
      opacity: dimmed ? 0.3 : 1,
      transition: `filter 0.45s ${CSS_EASE}, opacity 0.45s ${CSS_EASE}`,
    };
  };

  return (
    <MotionConfig reducedMotion="user">
      <p
        ref={ref}
        className={className}
        style={{
          display: "flex",
          flexWrap: "wrap",
          color,
          cursor: trigger === "click" ? "pointer" : undefined,
        }}
        onPointerEnter={trigger === "hover" ? handleEnter : undefined}
        onClick={trigger === "click" ? replay : undefined}
      >
        <span style={SR_ONLY}>{text}</span>
        {groups.map((indices, w) => (
          <span
            key={`word-${w}`}
            style={wordStyle(w)}
            onPointerEnter={focusOnHover ? () => setFocusWord(w) : undefined}
            onPointerLeave={focusOnHover ? () => setFocusWord(-1) : undefined}
          >
            {indices.map(renderPiece)}
          </span>
        ))}
      </p>
    </MotionConfig>
  );
}
