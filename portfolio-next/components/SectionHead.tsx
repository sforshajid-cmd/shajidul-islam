"use client";

import Reveal from "./Reveal";

export default function SectionHead({
  eyebrow,
  title,
  sub,
  center = false,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  center?: boolean;
}) {
  return (
    <div className={`flex ${center ? "justify-center text-center" : "justify-between"} items-end gap-10 flex-wrap mb-16`}>
      <div>
        <Reveal>
          <p className={`font-mono text-[12.5px] tracking-[0.16em] uppercase text-accent flex items-center gap-2.5 mb-4 ${center ? "justify-center" : ""}`}>
            {!center && <span className="w-6 h-px bg-accent" />}
            {eyebrow}
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="font-display font-semibold leading-[1.12] tracking-tight text-[32px] sm:text-[40px] md:text-[52px] max-w-[680px] mx-auto">
            {title}
          </h2>
        </Reveal>
      </div>
      {sub && (
        <Reveal delay={0.14}>
          <p className="text-muted text-[16.5px] max-w-[560px] leading-relaxed">{sub}</p>
        </Reveal>
      )}
    </div>
  );
}
