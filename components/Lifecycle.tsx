"use client";
import { useState } from "react";
import Reveal from "./Reveal";

const STAGES = ["Discover", "Strategize", "Design", "Build", "Launch", "Manage", "Grow"];

export default function Lifecycle() {
  const [active, setActive] = useState(0);
  return (
    <section id="work" className="py-24 md:py-32 bg-white text-ink">
      <div className="max-w-[1320px] mx-auto px-6 md:px-8">
        <Reveal className="max-w-xl mb-16">
          <div className="eyebrow">Product Lifecycle</div>
          <h2 className="font-display font-semibold text-[32px] md:text-[52px] leading-tight mt-2">
            WE DON&apos;T JUST BUILD IT.<br />WE KEEP IT MOVING.
          </h2>
        </Reveal>
        <Reveal>
          <div className="flex border-t border-b border-black/10 overflow-x-auto">
            {STAGES.map((s, i) => (
              <div
                key={s}
                onMouseEnter={() => setActive(i)}
                data-hoverable
                className="flex-1 min-w-[140px] py-8 px-5 border-r last:border-r-0 border-black/10 cursor-none transition-colors hover:bg-violet/5"
              >
                <span className="block text-xs text-black/40 font-display mb-3">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h5
                  className={`font-display text-base font-semibold transition-all ${
                    active === i ? "opacity-100 text-violet" : "opacity-35"
                  }`}
                >
                  {s}
                </h5>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
