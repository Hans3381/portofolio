import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import BlurText from "@/components/effects/BlurText";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-4xl flex-col items-start px-6 py-28 sm:px-10 lg:px-14">
      <BlurText
        text="404 // NOT FOUND"
        effect="blur"
        animateBy="words"
        direction="top"
        trigger="load"
        delay={50}
        stepDuration={0.3}
        blur={6}
        distance={14}
        className="font-mono text-xs font-medium tracking-[0.2em] text-[#4ECDC4] uppercase"
      />
      <h1 className="mt-4 font-display text-5xl font-bold tracking-[-0.03em] text-white sm:text-6xl">
        Page not found.
      </h1>
      <BlurText
        text="The requested archive entry does not exist in this portfolio index."
        effect="blur"
        animateBy="words"
        direction="top"
        trigger="load"
        delay={30}
        stepDuration={0.32}
        blur={8}
        distance={18}
        className="mt-5 max-w-md text-base leading-relaxed text-zinc-300"
      />
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#4ECDC4] px-5 py-3 font-display text-sm font-semibold text-[#09090B] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#64ded5]"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={2} />
        Return to Dashboard
      </Link>
    </section>
  );
}
