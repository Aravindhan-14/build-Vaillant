import Reveal from "./Reveal";

const PROJECTS: [string, string][] = [
  ["Financial SaaS", "Finedge"],
  ["E-Commerce", "Luxora"],
  ["Business Platform", "Nexcent"],
  ["Custom AI Product", "AI Assistant"],
];

export default function FeaturedWork() {
  return (
    <section id="featured-work" className="py-24 md:py-32 bg-ink2 text-white">
      <div className="max-w-[1320px] mx-auto px-6 md:px-8">
        <Reveal className="max-w-xl mb-16">
          <div className="eyebrow">Featured Work</div>
          <h2 className="font-display font-semibold text-[32px] md:text-[52px] leading-tight mt-2">
            DIGITAL PRODUCTS<br />BUILT TO PERFORM.
          </h2>
        </Reveal>
        <Reveal>
          {PROJECTS.map(([cat, name]) => (
            <div
              key={name}
              data-hoverable
              data-label="VIEW →"
              className="border-t last:border-b border-white/10 py-9 px-1 grid grid-cols-1 md:grid-cols-[96px_1.4fr_1fr] gap-6 items-center rounded-lg cursor-none group transition-colors hover:bg-violet/10"
            >
              <div className="h-[120px] rounded-xl bg-gradient-to-br from-violet-deep to-violet opacity-85 group-hover:scale-[1.03] group-hover:rotate-1 transition-transform" />
              <div>
                <span className="eyebrow">{cat}</span>
                <h4 className="font-display text-2xl font-semibold mt-1 group-hover:translate-x-2 transition-transform">{name}</h4>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold opacity-40 group-hover:opacity-100 group-hover:translate-x-1.5 transition-all md:justify-self-end">
                View Project <span>→</span>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
