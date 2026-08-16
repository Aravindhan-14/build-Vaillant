"use client";
import { useState } from "react";
import Reveal from "./Reveal";

const FAQS = [
  { q: "What does BuildVaillant build?", a: "Websites, web applications, SaaS products, dashboards, e-commerce platforms and AI-powered solutions." },
  { q: "Can you build custom web applications?", a: "Yes — we design and engineer custom web applications tailored to your specific business workflows." },
  { q: "Do you develop SaaS products?", a: "Yes, from initial product strategy through to a fully engineered, launch-ready SaaS platform." },
  { q: "Can you build AI-powered applications?", a: "Yes — AI assistants, automation, document intelligence and other practical AI systems." },
  { q: "Can you integrate payment and booking systems?", a: "Yes, we integrate payment processing, booking flows and other third-party systems as needed." },
  { q: "Do you handle deployment?", a: "Yes — we manage cloud deployment, CI/CD and infrastructure as part of every build." },
  { q: "What does 365-day support include?", a: "Monitoring, backups, security updates, maintenance, product updates and direct technical support." },
  { q: "Do you show pricing on the site?", a: "We keep pricing off the site since every build is scoped differently — request a quote and we'll get back to you with numbers." },
  { q: "How do we start?", a: "Request a quote below and we'll set up an initial discovery conversation." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="py-24 md:py-32 bg-white text-ink">
      <div className="max-w-[1320px] mx-auto px-6 md:px-8">
        <Reveal className="max-w-xl mb-16">
          <div className="eyebrow">FAQ</div>
          <h2 className="font-display font-semibold text-[32px] md:text-[52px] leading-tight mt-2">
            QUESTIONS,<br />ANSWERED.
          </h2>
        </Reveal>
        <Reveal>
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-t last:border-b border-black/10">
                <button
                  data-hoverable
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex justify-between items-center py-6 px-1 text-left hover:bg-violet/5 transition-colors"
                >
                  <span className="font-display text-base md:text-lg font-medium pr-5">{f.q}</span>
                  <span className="relative w-4 h-4 flex-shrink-0">
                    <span className="absolute w-full h-px top-1/2 left-0 bg-current" />
                    <span
                      className={`absolute w-px h-full left-1/2 top-0 bg-current transition-transform duration-300 ${
                        isOpen ? "rotate-90 opacity-0" : ""
                      }`}
                    />
                  </span>
                </button>
                <div
                  className="overflow-hidden transition-all duration-400"
                  style={{ maxHeight: isOpen ? 140 : 0 }}
                >
                  <p className="px-1 pb-6 text-sm text-ink/60 leading-relaxed max-w-xl">{f.a}</p>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
