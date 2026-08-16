import Reveal from "./Reveal";

const ITEMS = ["Product Thinking", "Design + Engineering", "AI-Ready", "365-Day Support"];

export default function Why() {
  return (
    <section className="py-24 md:py-32 bg-ink text-white">
      <div className="max-w-[1320px] mx-auto px-6 md:px-8">
        <Reveal className="max-w-xl mb-0 pb-14">
          <div className="eyebrow">Why BuildVaillant</div>
          <h2 className="font-display font-semibold text-[32px] md:text-[52px] leading-tight mt-2">
            ONE PARTNER.<br />FROM IDEA TO OPERATIONS.
          </h2>
        </Reveal>
        <Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 border-t border-white/10">
            {ITEMS.map((t, i) => (
              <div key={t} className="p-6 md:p-9 border-r border-b border-white/10 hover:bg-violet/10 transition-colors">
                <span className="text-xs text-white/40 font-display">{String(i + 1).padStart(2, "0")}</span>
                <h5 className="font-display text-lg font-semibold mt-4">{t}</h5>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
