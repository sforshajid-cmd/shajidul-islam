"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import Reveal from "./Reveal";
import { stats } from "@/lib/data";

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.floor(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <div ref={ref} className="font-display font-bold text-[34px] sm:text-[44px] bg-gradient-to-br from-accent to-accent2 bg-clip-text text-transparent">
      {display.toLocaleString()}+
    </div>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="relative z-[3] py-24 md:py-36">
      <div className="mx-auto max-w-[1280px] px-6 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="rounded-2xl border border-glassBrd bg-glass py-9 px-5">
                <Counter value={s.value} />
                <div className="text-muted text-[13px] mt-2 uppercase tracking-wide">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
