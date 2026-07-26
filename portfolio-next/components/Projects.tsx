"use client";

import { useRef } from "react";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { projects } from "@/lib/data";

function ProjectCard({ p, i }: { p: (typeof projects)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const rx = ((e.clientY - r.top) / r.height - 0.5) * -10;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 10;
    ref.current!.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <Reveal delay={i * 0.08}>
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="hoverable rounded-[20px] border border-glassBrd bg-glass overflow-hidden transition-[border-color,box-shadow] duration-300 hover:border-primary/55 hover:shadow-[0_30px_70px_-25px_rgba(124,58,237,0.5)]"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="h-[210px] flex items-center justify-center bg-gradient-to-br from-primary/35 to-accent/10">
          <span className="font-display text-[15px] text-white/75 tracking-wide">{p.name}</span>
        </div>
        <div className="px-7 pt-6 pb-7">
          <h3 className="font-display text-[21px] mb-2.5">{p.name}</h3>
          <p className="text-muted text-[14.5px] leading-relaxed mb-4">{p.desc}</p>
          <div className="flex flex-wrap gap-2 mb-5">
            {p.tags.map((t) => (
              <span key={t} className="font-mono text-[11px] px-2.5 py-1 rounded-lg border border-glassBrd text-muted">
                {t}
              </span>
            ))}
          </div>
          <div className="flex gap-6">
            <a href="#contact" className="text-[13.5px] font-semibold text-accent hover:text-accent2 flex items-center gap-1.5">
              Live Demo →
            </a>
            <a href="https://github.com" target="_blank" rel="noopener" className="text-[13.5px] font-semibold text-accent hover:text-accent2 flex items-center gap-1.5">
              GitHub →
            </a>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative z-[3] py-24 md:py-36">
      <div className="mx-auto max-w-[1280px] px-6 md:px-8">
        <SectionHead
          eyebrow="Projects"
          title="A few things I've shipped recently."
          sub="From client businesses to campaign microsites — each one built to actually convert, not just look good."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {projects.map((p, i) => (
            <ProjectCard key={p.name} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
