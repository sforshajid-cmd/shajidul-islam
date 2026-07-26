"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { contactInfo } from "@/lib/data";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      e.currentTarget.reset();
    }, 2200);
  };

  return (
    <section id="contact" className="relative z-[3] py-24 md:py-36">
      <div className="mx-auto max-w-[1280px] px-6 md:px-8">
        <SectionHead eyebrow="Contact" title="Have a project in mind? Let's build it." />
        <div className="grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr] gap-11 md:gap-16">
          <Reveal>
            <p className="text-muted text-[16.5px] leading-relaxed mb-8">
              Whether it&apos;s a full product, a landing page, or a growth campaign — tell me where you&apos;re stuck and
              I&apos;ll tell you how I&apos;d approach it.
            </p>
            <div className="flex flex-col gap-4">
              <a
                href={`mailto:${contactInfo.email}`}
                className="hoverable flex items-center gap-3.5 px-4.5 py-4 rounded-2xl border border-glassBrd bg-glass hover:border-accent hover:translate-x-1.5 transition-all"
              >
                <span className="w-9 h-9 rounded-[10px] bg-primary/20 flex items-center justify-center">✉</span>
                <span>
                  <b className="block text-sm">Email</b>
                  <span className="text-[12.5px] text-muted">{contactInfo.email}</span>
                </span>
              </a>
              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noopener"
                className="hoverable flex items-center gap-3.5 px-4.5 py-4 rounded-2xl border border-glassBrd bg-glass hover:border-accent hover:translate-x-1.5 transition-all"
              >
                <span className="w-9 h-9 rounded-[10px] bg-primary/20 flex items-center justify-center text-xs font-bold">in</span>
                <span>
                  <b className="block text-sm">LinkedIn</b>
                  <span className="text-[12.5px] text-muted">/in/shajidulislam01</span>
                </span>
              </a>
              <a
                href={contactInfo.facebook}
                target="_blank"
                rel="noopener"
                className="hoverable flex items-center gap-3.5 px-4.5 py-4 rounded-2xl border border-glassBrd bg-glass hover:border-accent hover:translate-x-1.5 transition-all"
              >
                <span className="w-9 h-9 rounded-[10px] bg-primary/20 flex items-center justify-center text-xs font-bold">f</span>
                <span>
                  <b className="block text-sm">Facebook</b>
                  <span className="text-[12.5px] text-muted">/lifeofshajid</span>
                </span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4.5">
                <div>
                  <label className="block font-mono text-[12.5px] text-muted mb-2">Name</label>
                  <input required placeholder="Your name" className="w-full px-4 py-3.5 rounded-xl bg-glass border border-glassBrd focus:border-accent focus:shadow-[0_0_0_3px_rgba(0,245,255,0.12)] outline-none transition-all text-[14.5px]" />
                </div>
                <div>
                  <label className="block font-mono text-[12.5px] text-muted mb-2">Email</label>
                  <input required type="email" placeholder="you@email.com" className="w-full px-4 py-3.5 rounded-xl bg-glass border border-glassBrd focus:border-accent focus:shadow-[0_0_0_3px_rgba(0,245,255,0.12)] outline-none transition-all text-[14.5px]" />
                </div>
              </div>
              <div>
                <label className="block font-mono text-[12.5px] text-muted mb-2">Subject</label>
                <input placeholder="What's this about?" className="w-full px-4 py-3.5 rounded-xl bg-glass border border-glassBrd focus:border-accent focus:shadow-[0_0_0_3px_rgba(0,245,255,0.12)] outline-none transition-all text-[14.5px]" />
              </div>
              <div>
                <label className="block font-mono text-[12.5px] text-muted mb-2">Message</label>
                <textarea required placeholder="Tell me about your project..." rows={5} className="w-full px-4 py-3.5 rounded-xl bg-glass border border-glassBrd focus:border-accent focus:shadow-[0_0_0_3px_rgba(0,245,255,0.12)] outline-none transition-all text-[14.5px] resize-y" />
              </div>
              <button
                type="submit"
                className="hoverable inline-flex items-center gap-2 rounded-full px-7 py-4 text-[14.5px] font-semibold bg-gradient-to-br from-primary to-accent2 hover:shadow-[0_0_40px_rgba(124,58,237,0.55)] transition-shadow"
              >
                {sent ? "Message Sent ✓" : "Send Message →"}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
