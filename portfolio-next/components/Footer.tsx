"use client";

import { navItems, contactInfo } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative z-[3] border-t border-line pt-12 pb-9">
      <div className="mx-auto max-w-[1280px] px-6 md:px-8">
        <div className="flex justify-between items-center flex-wrap gap-6 mb-9">
          <a href="#" className="font-display font-bold text-xl flex items-center gap-2.5 hoverable">
            <span className="h-8 w-8 rounded-[10px] bg-gradient-to-br from-primary to-accent2 flex items-center justify-center text-sm font-bold">
              SI
            </span>
            Shajidul
          </a>
          <ul className="flex gap-7 flex-wrap">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-muted text-[13.5px] hover:text-white transition-colors hoverable">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex gap-3">
            <a href={`mailto:${contactInfo.email}`} aria-label="Email" className="hoverable w-9 h-9 rounded-[10px] border border-glassBrd flex items-center justify-center hover:border-accent hover:-translate-y-1 transition-all">
              ✉
            </a>
            <a href={contactInfo.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn" className="hoverable w-9 h-9 rounded-[10px] border border-glassBrd flex items-center justify-center hover:border-accent hover:-translate-y-1 transition-all text-xs font-bold">
              in
            </a>
            <a href={contactInfo.facebook} target="_blank" rel="noopener" aria-label="Facebook" className="hoverable w-9 h-9 rounded-[10px] border border-glassBrd flex items-center justify-center hover:border-accent hover:-translate-y-1 transition-all text-xs font-bold">
              f
            </a>
          </div>
        </div>
        <div className="flex justify-between items-center flex-wrap gap-4 text-muted text-[12.5px]">
          <span>© 2026 Shajidul Islam. Built from Cumilla, Bangladesh.</span>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="hoverable w-[42px] h-[42px] rounded-full border border-glassBrd flex items-center justify-center hover:border-accent hover:-translate-y-1 transition-all"
          >
            ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
