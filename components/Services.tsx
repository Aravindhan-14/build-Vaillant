"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";

const SERVICES = [
  { name: "Websites", eyebrow: "Websites", title: "Marketing Sites", desc: "Fast, editorial websites built to convert and represent the brand well." },
  { name: "Web Applications", eyebrow: "Web Applications", title: "Custom Web Apps", desc: "Purpose-built tools for internal teams and customer-facing workflows." },
  { name: "SaaS Products", eyebrow: "SaaS Products", title: "SaaS Platforms", desc: "Multi-tenant products engineered to scale from first user to thousands." },
  { name: "AI Solutions", eyebrow: "AI Solutions", title: "AI Systems", desc: "Assistants and automation that plug directly into how the business runs." },
  { name: "Dashboards", eyebrow: "Dashboards", title: "Analytics Dashboards", desc: "Clear, real-time views into the metrics that matter most." },
  { name: "E-Commerce", eyebrow: "E-Commerce", title: "Storefronts", desc: "Commerce experiences built for conversion, speed and reliability." },
  { name: "Custom Business Software", eyebrow: "Business Software", title: "Internal Tools", desc: "Custom software that replaces spreadsheets and manual process." },
  { name: "Automation", eyebrow: "Automation", title: "Workflow Automation", desc: "Systems that remove repetitive work and reduce operational overhead." },
];

export default function Services() {
  const [active, setActive] = useState(0);
  return (
    <section id="services" className="py-24 md:py-32 bg-paper text-ink">
      <div className="max-w-[1320px] mx-auto px-6 md:px-8">
        <Reveal className="max-w-xl mb-16">
          <div className="eyebrow">What We Build</div>
          <h2 className="font-display font-semibold text-[32px] md:text-[52px] leading-tight mt-2">
            FROM IDEA TO<br />DIGITAL PRODUCT.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink/60 max-w-md">
            We design and engineer digital products around real business goals — from
            high-performance websites to complex software platforms and AI systems.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-start">
          <Reveal>
            {SERVICES.map((s, i) => (
              <div
                key={s.name}
                data-hoverable
                data-label="VIEW →"
                onMouseEnter={() => setActive(i)}
                className={`border-t last:border-b border-black/10 py-6 px-1 flex items-center justify-between rounded-lg transition-all duration-300 cursor-none ${
                  active === i ? "pl-4 bg-violet/5" : ""
                }`}
              >
                <span className="flex items-center">
                  <span className="text-xs text-black/40 font-display mr-5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`font-display text-xl md:text-2xl font-medium transition-colors ${
                      active === i ? "text-violet" : ""
                    }`}
                  >
                    {s.name}
                  </span>
                </span>
                <span
                  className={`transition-all duration-300 ${
                    active === i ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"
                  }`}
                >
                  ↗
                </span>
              </div>
            ))}
          </Reveal>
          <div className="hidden md:block sticky top-28 h-[340px] rounded-[20px] bg-ink overflow-hidden shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 1.05, filter: "blur(6px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 1.05, filter: "blur(6px)" }}
                transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
                className="absolute inset-0 flex items-center justify-center p-8"
              >
                <div>
                  <div className="eyebrow text-violet-light">{SERVICES[active].eyebrow}</div>
                  <h4 className="font-display text-2xl font-semibold text-white mt-2">
                    {SERVICES[active].title}
                  </h4>
                  <p className="text-[13px] text-white/60 mt-2 leading-relaxed">
                    {SERVICES[active].desc}
                  </p>
                  <div className="flex gap-2 mt-5">
                    {[0, 1, 2, 3].map((k) => (
                      <div key={k} className="h-11 flex-1 rounded-md bg-white/5 border border-white/10" />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
