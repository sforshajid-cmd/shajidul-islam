"use client";

import { useRef } from "react";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { skills } from "@/lib/data";

function SkillCard({ cat, name, i }: { cat: string; name: string; i: number }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    ref.current!.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current!.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <Reveal delay={(i % 8) * 0.04}>
      <div
        ref={ref}
        onMouseMove={onMove}
        className="hoverable group relative overflow-hidden rounded-2xl border border-glassBrd bg-glass p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(220px circle at var(--mx,50%) var(--my,50%), rgba(124,58,237,0.35), transparent 70%)",
          }}
        />
        <span className="relative z-10 block font-mono text-[10.5px] uppercase tracking-wide text-accent mb-2.5">{cat}</span>
        <h4 className="relative z-10 font-display font-semibold text-[17px]">{name}</h4>
      </div>
    </Reveal>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative z-[3] py-24 md:py-36">
      <div className="mx-auto max-w-[1280px] px-6 md:px-8">
        <SectionHead
          eyebrow="Skills"
          title="Tools I reach for when building something real."
          sub="A working stack across development, design and growth — chosen because it ships, not because it trends."
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {skills.map(([cat, name], i) => (
            <SkillCard key={name} cat={cat} name={name} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
