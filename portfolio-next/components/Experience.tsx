import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="relative z-[3] py-24 md:py-36">
      <div className="mx-auto max-w-[1280px] px-6 md:px-8">
        <SectionHead eyebrow="Experience" title="Where the work has taken me so far." />
        <div className="border-l border-line ml-1.5">
          {experience.map((e, i) => (
            <Reveal key={e.role} delay={i * 0.08} className="relative pl-11 pb-14 last:pb-0">
              <span className="absolute -left-[6.5px] top-0.5 w-3 h-3 rounded-full bg-gradient-to-br from-primary to-accent shadow-[0_0_16px_rgba(0,245,255,0.6)]" />
              <div className="rounded-2xl border border-glassBrd bg-glass px-7 py-6">
                <div className="flex justify-between flex-wrap gap-2 mb-2">
                  <h4 className="font-display text-[19px]">{e.role}</h4>
                  <span className="font-mono text-[12.5px] text-accent2">{e.range}</span>
                </div>
                <p className="text-muted text-[14.5px] leading-relaxed">{e.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
