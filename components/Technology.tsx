import Reveal from "./Reveal";

const COLS: [string, string[]][] = [
  ["Frontend", ["Next.js", "React", "TypeScript"]],
  ["Backend", ["Node.js", "Python", "APIs", "Databases"]],
  ["AI", ["LLMs", "RAG", "AI APIs", "Automation"]],
  ["Cloud", ["Deployment", "CI / CD", "Monitoring"]],
];

export default function Technology() {
  return (
    <section className="py-24 md:py-32 bg-white text-ink">
      <div className="max-w-[1320px] mx-auto px-6 md:px-8">
        <Reveal className="max-w-xl mb-16">
          <div className="eyebrow">Technology</div>
          <h2 className="font-display font-semibold text-[32px] md:text-[52px] leading-tight mt-2">
            A MODERN, RELIABLE<br />TECHNICAL FOUNDATION.
          </h2>
        </Reveal>
        <Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-7">
            {COLS.map(([col, tags]) => (
              <div key={col}>
                <span className="eyebrow block mb-3.5">{col}</span>
                {tags.map((t) => (
                  <div
                    key={t}
                    data-hoverable
                    className="text-sm py-2.5 border-b border-black/10 opacity-80 hover:opacity-100 hover:text-violet hover:pl-2 transition-all cursor-none"
                  >
                    {t}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
