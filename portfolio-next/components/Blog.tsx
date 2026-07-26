import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { posts } from "@/lib/data";

export default function Blog() {
  return (
    <section id="blog" className="relative z-[3] py-24 md:py-36">
      <div className="mx-auto max-w-[1280px] px-6 md:px-8">
        <SectionHead eyebrow="Writing" title="Notes on code, business, and mindset." />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {posts.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.08}>
              <div className="hoverable h-full rounded-[18px] border border-glassBrd bg-glass overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-accent">
                <div className="h-[130px] flex items-center px-6 bg-gradient-to-br from-accent2/30 to-primary/20">
                  <span className="font-mono text-[11px] text-accent uppercase tracking-wide">{p.cat}</span>
                </div>
                <div className="p-6">
                  <h4 className="font-display text-[16.5px] leading-snug mb-2.5">{p.title}</h4>
                  <span className="font-mono text-[11.5px] text-muted">{p.date}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
