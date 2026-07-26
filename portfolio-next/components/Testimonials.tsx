import SectionHead from "./SectionHead";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  const looped = [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="relative z-[3] py-24 md:py-36">
      <div className="mx-auto max-w-[1280px] px-6 md:px-8">
        <SectionHead eyebrow="Testimonials" title="What people say after working with me." />
      </div>
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="flex gap-5 w-max animate-marquee hover:[animation-play-state:paused]">
          {looped.map((t, i) => (
            <div key={i} className="w-[340px] shrink-0 rounded-2xl border border-glassBrd bg-glass backdrop-blur-md p-7">
              <p className="text-muted text-[14.5px] leading-relaxed mb-5">&quot;{t.q}&quot;</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-accent2 flex items-center justify-center font-display text-[13px] font-bold">
                  {t.n.split(" ").map((w) => w[0]).join("")}
                </div>
                <div>
                  <b className="text-sm block">{t.n}</b>
                  <span className="text-xs text-muted">{t.r}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
