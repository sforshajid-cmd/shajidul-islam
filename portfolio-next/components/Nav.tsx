"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/lib/data";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
        scrolled ? "py-3 bg-bg/70 backdrop-blur-xl border-b border-line" : "py-5 border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-8 flex items-center justify-between">
        <a href="#" className="font-display font-bold text-xl flex items-center gap-2.5 hoverable">
          <span className="h-8 w-8 rounded-[10px] bg-gradient-to-br from-primary to-accent2 flex items-center justify-center text-sm font-bold shadow-[0_0_24px_rgba(124,58,237,0.55)]">
            SI
          </span>
          Shajidul
        </a>

        <ul
          className={`fixed md:static top-0 right-0 h-screen md:h-auto w-[78%] max-w-[320px] md:w-auto
          bg-[rgba(6,9,24,0.98)] md:bg-transparent backdrop-blur-xl md:backdrop-blur-none
          border-l md:border-l-0 border-line flex flex-col md:flex-row items-center md:items-center
          justify-center md:justify-start gap-7 md:gap-9 transition-[right] duration-400 ease-in-out
          ${open ? "right-0" : "-right-full md:right-0"}`}
        >
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm text-muted hover:text-white transition-colors relative group hoverable"
              >
                {item.label}
                <span className="absolute left-0 -bottom-1 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:flex text-[13px] px-5 py-2.5 rounded-full border border-glassBrd bg-glass items-center gap-2 hover:border-accent hover:shadow-[0_0_20px_rgba(0,245,255,0.25)] transition-all hoverable"
        >
          Let&apos;s talk →
        </a>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden relative w-6 h-4 hoverable"
        >
          <span className={`absolute left-0 top-0 w-full h-[1.5px] bg-white transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`absolute left-0 top-[7px] w-full h-[1.5px] bg-white transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`absolute left-0 top-[14px] w-full h-[1.5px] bg-white transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </button>
      </div>
    </nav>
  );
}
