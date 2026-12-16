import DemoForm from "./DemoForm";
import ScrollReveal from "./ScrollReveal";

export default function DemoCTA() {
  return (
    <section
      id="book-a-demo"
      className="stage relative py-32 px-6 bg-primary-dark overflow-hidden"
    >
      {/* Keep previously shared links to the form working. */}
      <span id="waitlist" className="absolute top-0" aria-hidden="true" />

      {/* Ambient depth */}
      <div className="blob animate-drift bg-accent/25 w-[520px] h-[520px] -top-40 -left-20" />
      <div className="blob animate-drift-slow bg-primary-light/40 w-[420px] h-[420px] -bottom-40 -right-20" />

      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <ScrollReveal variant="up">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/15 text-accent text-xs font-semibold tracking-wide uppercase border border-accent/30 mb-5">
            Live demo
          </span>
        </ScrollReveal>
        <ScrollReveal variant="up" delay={1}>
          <h2 className="text-3xl sm:text-5xl font-bold text-white leading-tight text-balance">
            See BuildSimple{" "}
            <span className="text-accent">in action.</span>
          </h2>
        </ScrollReveal>
        <ScrollReveal variant="up" delay={2}>
          <p className="mt-5 text-white/60 text-base sm:text-lg leading-relaxed">
            Book a demo and we&apos;ll email you to find a time that works for your team.
          </p>
        </ScrollReveal>
        <ScrollReveal variant="scale" delay={3}>
          <div className="mt-10">
            <DemoForm />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
