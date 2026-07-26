import Reveal from "./Reveal";

export default function Goals() {
  return (
    <section className="relative z-[3] py-24 md:py-32 text-center">
      <div className="mx-auto max-w-[1280px] px-6 md:px-8">
        <Reveal>
          <p className="font-mono text-[12.5px] tracking-[0.16em] uppercase text-accent mb-6">Mission</p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="font-display font-semibold leading-[1.28] text-[26px] sm:text-[34px] md:text-[48px] max-w-[900px] mx-auto">
            My mission is to build products that{" "}
            <span className="text-gradient animate-shine">impact millions</span> and establish a{" "}
            <span className="text-gradient animate-shine">billion-dollar</span> technology company.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
