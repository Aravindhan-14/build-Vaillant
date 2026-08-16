import Reveal from "./Reveal";

const TAGS = ["Design", "Engineering", "AI", "Deployment", "Support"];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-paper text-ink">
      <div className="max-w-[1320px] mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
        <Reveal>
          <div className="eyebrow">About</div>
          <h2 className="font-display font-semibold text-[32px] md:text-[52px] leading-tight mt-2">
            BUILD DIGITAL.<br />THINK LONG TERM.
          </h2>
          <p className="mt-5 text-sm text-ink/65 max-w-md leading-relaxed">
            BuildVaillant helps businesses turn ideas into useful digital products
            — and keeps those products evolving after launch.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="h-[320px] rounded-[20px] bg-gradient-to-br from-violet-deep to-ink relative overflow-hidden flex flex-wrap content-center gap-3 p-7">
          {TAGS.map((t) => (
            <span
              key={t}
              className="text-xs font-semibold text-white bg-white/[.08] border border-white/20 px-3.5 py-2 rounded-full hover:-translate-y-1 hover:bg-white/20 transition-all"
            >
              {t}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
