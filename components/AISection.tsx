import Reveal from "./Reveal";

const CAPS = [
  "AI Assistants", "AI Chatbots", "AI Automation", "Document Intelligence",
  "AI Search", "Recommendation Systems", "Custom AI Applications", "Business Intelligence",
];
const STATS: [string, string][] = [
  ["REVENUE", "+18.4%"], ["CONVERSION", "4.7%"], ["RETENTION", "92%"], ["RECOMMENDATIONS", "3 New"],
];

export default function AISection() {
  return (
    <section id="ai" className="py-24 md:py-32 bg-white text-ink">
      <div className="max-w-[1320px] mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-[.9fr_1.1fr] gap-12 items-center">
        <Reveal>
          <div className="eyebrow">Applied AI</div>
          <h2 className="font-display font-semibold text-[28px] md:text-[46px] leading-tight mt-2">
            AI THAT SOLVES<br />REAL BUSINESS PROBLEMS.
          </h2>
          <p className="mt-4 text-sm text-ink/65 max-w-md leading-relaxed">
            From intelligent assistants to workflow automation, we build practical
            AI systems that help businesses work smarter.
          </p>
          <div className="flex flex-wrap gap-2.5 mt-6">
            {CAPS.map((c) => (
              <span
                key={c}
                data-hoverable
                className="text-xs font-semibold px-3.5 py-2 rounded-full border border-black/10 hover:bg-ink hover:text-white hover:border-ink hover:-translate-y-0.5 transition-all cursor-none"
              >
                {c}
              </span>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1} className="bg-ink rounded-[20px] p-6 text-white relative overflow-hidden shadow-2xl hover:-translate-y-1.5 transition-transform">
          <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full bg-violet/50 blur-2xl pulse-glow" />
          <div className="eyebrow relative">AI ASSISTANT</div>
          <div className="bg-white/[.07] rounded-lg px-4 py-3 text-sm max-w-[82%] my-4 relative">
            Analyze this month&apos;s customer activity.
          </div>
          <div className="grid grid-cols-2 gap-2.5 relative">
            {STATS.map(([k, v]) => (
              <div key={k} className="bg-violet/15 border border-violet/30 rounded-lg p-3.5 hover:-translate-y-1 transition-transform">
                <div className="eyebrow text-[9px]">{k}</div>
                <b className="font-display text-[19px] block mt-1">{v}</b>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
