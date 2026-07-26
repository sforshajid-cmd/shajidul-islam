import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { timeline } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="relative z-[3] py-24 md:py-36">
      <div className="mx-auto max-w-[1280px] px-6 md:px-8">
        <SectionHead eyebrow="About" title="The person behind the code — and the business behind the person." />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          <Reveal className="text-muted text-[16px] leading-[1.85] space-y-5">
            <p>
              I&apos;m <strong className="text-white font-semibold">Shajidul Islam</strong>, a web developer and digital strategist
              working out of Cumilla, Bangladesh. I write code the way I make decisions — carefully, deliberately, and with the
              end result in mind long before the first line is typed.
            </p>
            <p>
              I started coding out of curiosity about how things worked underneath the surface, and stayed because building
              something from nothing — a blank editor turning into a working product — never stopped feeling like a small kind
              of magic.
            </p>
            <p>
              That curiosity grew into an entrepreneurial mindset. I don&apos;t just want to build websites for other people&apos;s
              businesses; I want to understand how those businesses work, where they lose money, where they leave opportunity
              on the table, and fix it with better technology and sharper strategy.
            </p>
            <p>
              The long-term vision is bigger than any single client project:{" "}
              <strong className="text-white font-semibold">
                building products that scale, teams that execute, and eventually, a technology company built to last.
              </strong>
            </p>
          </Reveal>

          <Reveal delay={0.1} className="border-l border-line pl-8">
            {timeline.map((item, i) => (
              <div key={item.year} className={`relative ${i !== timeline.length - 1 ? "pb-9" : ""}`}>
                <span className="absolute -left-[37px] top-1 w-[11px] h-[11px] rounded-full bg-bg border-2 border-accent" />
                <span className="font-mono text-accent text-[12.5px] tracking-wide mb-1.5 block">{item.year}</span>
                <h4 className="font-display text-lg mb-1.5">{item.title}</h4>
                <p className="text-muted text-[14.5px] leading-relaxed">{item.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
