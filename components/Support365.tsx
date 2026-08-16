"use client";
import { useState } from "react";
import Reveal from "./Reveal";

const ORBIT = [
  { label: "Monitoring", desc: "Performance and uptime monitoring.", style: { top: "6%", left: "10%" } },
  { label: "Backups", desc: "Regular backups and recovery readiness.", style: { top: "12%", right: "6%" } },
  { label: "Security", desc: "Security updates and protection.", style: { bottom: "20%", left: "0%" } },
  { label: "Maintenance", desc: "Technical maintenance and fixes.", style: { bottom: "8%", right: "0%" } },
  { label: "Updates", desc: "Ongoing product and content updates.", style: { top: "44%", left: "-8%" } },
  { label: "Support", desc: "Direct technical support.", style: { top: "48%", right: "-8%" } },
];

export default function Support365() {
  const [desc, setDesc] = useState("Hover a label to see what's included.");
  return (
    <section className="py-24 md:py-32 bg-ink text-white text-center overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-6 md:px-8">
        <Reveal>
          <h2 className="font-display font-semibold text-[28px] md:text-[52px] leading-tight">
            LAUNCH DAY ISN&apos;T THE END.<br />
            <span className="opacity-35">IT&apos;S DAY ONE.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="relative mx-auto my-14 h-[270px] flex items-center justify-center">
          <div
            className="font-display font-bold leading-none text-[84px] md:text-[210px] bg-gradient-to-b from-white to-violet-light bg-clip-text text-transparent"
          >
            365
          </div>
          <div className="absolute bottom-4 text-[11px] tracking-[.2em] text-white/50 uppercase">
            Days of Continuous Support
          </div>
          {ORBIT.map((o, i) => (
            <div
              key={o.label}
              data-hoverable
              style={{ ...o.style, animationDelay: `${i * 0.5}s` }}
              onMouseEnter={() => setDesc(o.desc)}
              className="absolute float-anim text-[10.5px] tracking-wider uppercase font-semibold text-white bg-white/[.06] border border-white/15 px-4 py-2 rounded-full cursor-none transition-all hover:bg-violet hover:border-violet hover:scale-105"
            >
              {o.label}
            </div>
          ))}
        </Reveal>
        <div className="mt-5 min-h-[22px] text-sm text-white/65">{desc}</div>
      </div>
    </section>
  );
}
