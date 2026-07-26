import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="relative z-[3] py-24 md:py-36">
      <div className="mx-auto max-w-[1280px] px-6 md:px-8">
        <SectionHead eyebrow="Services" title="How I can help you build." />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <Reveal key={s.t} delay={(i % 3) * 0.08}>
              <div className="hoverable h-full rounded-[18px] border border-glassBrd bg-glass px-7 py-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent2">
                <span className="font-mono text-muted text-xs mb-4 block">0{i + 1}</span>
                <h4 className="font-display text-[18.5px] mb-2.5">{s.t}</h4>
                <p className="text-muted text-sm leading-relaxed">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
