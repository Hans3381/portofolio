"use client";

import { TechIcon } from "@/components/projects/TechIcon";

interface TechMarqueeProps {
  readonly items: readonly string[];
  readonly label: string;
}

function MarqueeItem({ name }: { readonly name: string }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-3.5 px-7 text-zinc-200 transition-colors duration-200 hover:text-[#4ECDC4] sm:gap-4 sm:px-9">
      <TechIcon
        name={name}
        className="h-6 w-6 shrink-0 text-[#4ECDC4] sm:h-7 sm:w-7 lg:h-8 lg:w-8"
      />
      <span className="whitespace-nowrap font-display text-lg font-medium tracking-[-0.015em] sm:text-2xl lg:text-[1.75rem]">
        {name}
      </span>
      <span
        aria-hidden="true"
        className="ml-4 h-1.5 w-1.5 shrink-0 rotate-45 bg-white/25 sm:ml-6"
      />
    </span>
  );
}

export function TechMarquee({ items, label }: TechMarqueeProps) {
  if (items.length === 0) {
    return null;
  }

  const repeatCount = Math.max(2, Math.ceil(10 / items.length));
  const halfTrackItems = Array.from({ length: repeatCount }, (_, cycle) =>
    items.map((item) => ({ key: `${cycle}-${item}`, name: item })),
  ).flat();

  const durationSeconds = Math.max(28, halfTrackItems.length * 3.2);

  return (
    <div className="tech-marquee tech-marquee-mask relative overflow-hidden py-2">
      {/* Semantic list for screen readers without duplicated clone noise */}
      <ul aria-label={label} className="sr-only">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div
        aria-hidden="true"
        style={{ animationDuration: `${durationSeconds}s` }}
        className="tech-marquee-track flex w-max items-center"
      >
        <div className="flex shrink-0 items-center">
          {halfTrackItems.map((entry) => (
            <MarqueeItem key={`a-${entry.key}`} name={entry.name} />
          ))}
        </div>
        <div className="flex shrink-0 items-center motion-reduce:hidden">
          {halfTrackItems.map((entry) => (
            <MarqueeItem key={`b-${entry.key}`} name={entry.name} />
          ))}
        </div>
      </div>
    </div>
  );
}