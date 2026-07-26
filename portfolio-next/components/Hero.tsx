"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { roles } from "@/lib/data";

function useTypewriter(words: string[]) {
  const [text, setText] = useState("");
  useEffect(() => {
    let ri = 0, ci = 0, deleting = false;
    let timeout: ReturnType<typeof setTimeout>;
    const tick = () => {
      const word = words[ri];
      if (!deleting) {
        ci++;
        setText(word.slice(0, ci));
        if (ci === word.length) {
          deleting = true;
          timeout = setTimeout(tick, 1300);
          return;
        }
      } else {
        ci--;
        setText(word.slice(0, ci));
        if (ci === 0) {
          deleting = false;
          ri = (ri + 1) % words.length;
        }
      }
      timeout = setTimeout(tick, deleting ? 38 : 68);
    };
    tick();
    return () => clearTimeout(timeout);
  }, [words]);
  return text;
}

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 },
  }),
};

export default function Hero() {
  const typed = useTypewriter(roles);

  return (
    <header className="relative z-[3] min-h-screen flex items-center pt-32 pb-16">
      <div className="mx-auto max-w-[1280px] px-6 md:px-8 grid grid-cols-1 md:grid-cols-[1fr_1.15fr] gap-14 md:gap-16 items-center">
        <div>
          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={0} className="font-mono text-accent text-[15px] tracking-wide">
            Hello, I&apos;m
          </motion.p>
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="font-display font-bold leading-[1.03] tracking-tight text-[42px] sm:text-[56px] md:text-[72px] lg:text-[84px] mt-3 mb-2"
          >
            Shajidul{" "}
            <span className="text-gradient animate-shine">Islam</span>
          </motion.h1>

          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={2} className="h-11 flex items-center mb-6">
            <span className="font-display text-[22px] text-muted mr-2.5">I&apos;m a</span>
            <span className="font-display text-[22px] font-semibold text-accent2">{typed}</span>
            <span className="inline-block w-0.5 h-[22px] bg-accent ml-1 animate-blink" />
          </motion.div>

          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={3} className="text-muted text-[17px] leading-relaxed max-w-[520px] mb-9">
            I build digital experiences, scalable products, and ambitious ideas that solve real-world problems — based in
            Cumilla, Bangladesh, working with founders and teams everywhere.
          </motion.p>

          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={4} className="flex flex-wrap gap-4 mb-11">
            <a href="#projects" className="hoverable inline-flex items-center gap-2 rounded-full px-7 py-4 text-[14.5px] font-semibold bg-gradient-to-br from-primary to-accent2 hover:shadow-[0_0_40px_rgba(124,58,237,0.55)] transition-shadow">
              View Projects
            </a>
            <a href={`mailto:sforshajid@gmail.com`} className="hoverable inline-flex items-center gap-2 rounded-full px-7 py-4 text-[14.5px] font-semibold border border-glassBrd bg-glass hover:border-accent hover:shadow-[0_0_24px_rgba(0,245,255,0.2)] transition-all">
              Download Résumé
            </a>
            <a href="#contact" className="hoverable inline-flex items-center gap-2 rounded-full px-7 py-4 text-[14.5px] font-semibold border border-glassBrd bg-glass hover:border-accent hover:shadow-[0_0_24px_rgba(0,245,255,0.2)] transition-all">
              Let&apos;s Talk
            </a>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={5} className="flex gap-9 flex-wrap">
            {[["30+", "Projects Shipped"], ["4+", "Years Building"], ["20+", "Happy Clients"]].map(([n, l]) => (
              <div key={l}>
                <b className="block font-display text-[26px]">{n}</b>
                <span className="text-muted text-[12.5px] uppercase tracking-wide">{l}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="relative flex justify-center"
        >
          <div className="absolute w-[410px] h-[410px] rounded-full border border-dashed border-glassBrd opacity-35 animate-spin_slow" />
          <div
            className="absolute w-[460px] h-[460px] rounded-full border border-glassBrd opacity-20"
            style={{ animation: "spin_slow 34s linear infinite reverse" }}
          />
          <div className="relative w-[300px] h-[380px] sm:w-[340px] sm:h-[420px] rounded-[28px] border border-glassBrd backdrop-blur-md flex items-center justify-center bg-gradient-to-br from-primary/30 to-accent/10 shadow-[0_30px_90px_-20px_rgba(124,58,237,0.45)]">
            <span className="font-display font-bold text-[110px] sm:text-[120px] bg-gradient-to-br from-white to-accent bg-clip-text text-transparent opacity-90">
              SI
            </span>
            <div className="absolute -bottom-4 -left-4 px-4 py-2.5 rounded-2xl bg-bg2/85 border border-glassBrd backdrop-blur-md font-mono text-xs flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse_dot" />
              Available for work
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-9 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5 text-muted font-mono text-[11px] tracking-widest">
        <span>SCROLL</span>
        <div className="w-px h-9 bg-gradient-to-b from-accent to-transparent animate-scrolldown" />
      </div>
    </header>
  );
}
