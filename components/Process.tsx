import Reveal from "./Reveal";

const STEPS: [string, string][] = [
  ["Discover", "Understanding your business, users and goals."],
  ["Strategize", "Defining scope, priorities and technical approach."],
  ["Design", "Crafting the experience, interface and system."],
  ["Develop", "Engineering the product with care and precision."],
  ["Test", "Validating quality, performance and reliability."],
  ["Launch", "Shipping with confidence and ongoing support."],
];

export default function Process() {
  return (
    <section id="process" className="py-24 md:py-32 bg-ink text-white">
      <div className="max-w-[1320px] mx-auto px-6 md:px-8">
        <Reveal className="max-w-xl mb-16">
          <div className="eyebrow">Process</div>
          <h2 className="font-display font-semibold text-[32px] md:text-[52px] leading-tight mt-2">
            FROM IDEA<br />TO LAUNCH.
          </h2>
        </Reveal>
        <Reveal>
          {STEPS.map(([t, d], i) => (
            <div
              key={t}
              data-hoverable
              className="group border-t last:border-b border-white/10 py-7 px-1 grid grid-cols-[80px_1fr] gap-6 items-start cursor-none hover:bg-violet/10 transition-colors rounded-lg"
            >
              <span className="font-display text-sm opacity-40 group-hover:text-[32px] group-hover:opacity-100 group-hover:text-violet-light transition-all">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h5 className="font-display text-xl font-semibold">{t}</h5>
                <div className="max-h-0 group-hover:max-h-16 overflow-hidden opacity-0 group-hover:opacity-70 group-hover:mt-2 transition-all text-sm">
                  {d}
                </div>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
