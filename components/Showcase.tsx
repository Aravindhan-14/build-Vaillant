import Reveal from "./Reveal";

export default function Showcase() {
  return (
    <section className="py-24 md:py-32 bg-ink2 text-white text-center">
      <div className="max-w-[1320px] mx-auto px-6 md:px-8">
        <Reveal className="max-w-xl mx-auto mb-14">
          <div className="eyebrow">Product Craft</div>
          <h2 className="font-display font-semibold text-[30px] md:text-[48px] leading-tight mt-2">
            SOFTWARE SHOULD FEEL<br />AS GOOD AS IT WORKS.
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-white/60">
            Interfaces engineered for clarity, speed and confidence — built to be
            lived in every day, not just launched once.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="max-w-[820px] mx-auto rounded-[20px] bg-white/[.03] border border-white/10 p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-left">
            <div className="bg-white/[.04] border border-white/10 rounded-xl p-5">
              <div className="eyebrow text-[10px]">REVENUE</div>
              <div className="font-display text-xl mt-2">$482,110</div>
              <div className="flex items-end gap-1.5 h-12 mt-4">
                {[40, 60, 35, 80, 55, 90].map((h, i) => (
                  <div key={i} style={{ height: `${h}%` }} className="flex-1 bg-violet-light/70 rounded-sm" />
                ))}
              </div>
            </div>
            <div className="bg-white/[.04] border border-white/10 rounded-xl p-5">
              <div className="eyebrow text-[10px]">CONVERSION</div>
              <div className="font-display text-xl mt-2">Optimized Funnel</div>
              {[80, 55, 70].map((w, i) => (
                <div key={i} style={{ width: `${w}%` }} className="h-2 rounded bg-white/15 mt-3" />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
