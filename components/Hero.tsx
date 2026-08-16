"use client";
import { motion } from "framer-motion";
import HeroScene from "./HeroScene";
import { useEffect, useState } from "react";

const lineVariant = {
  hidden: { y: "110%" },
  show: (i: number) => ({
    y: 0,
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 + i * 0.1 },
  }),
};

export default function Hero({ ready }: { ready: boolean }) {
  const [scrollTop, setScrollTop] = useState(0);
  useEffect(() => {
    const onScroll = () => setScrollTop(window.scrollY);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const lines = ["WE BUILD", "DIGITAL PRODUCTS", "THAT MOVE BUSINESS", "FORWARD."];

  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-32 pb-16 bg-ink text-white"
    >
      <HeroScene active={ready} />
      <div className="relative z-[2] max-w-[1320px] mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-[1.15fr_.85fr] gap-10 items-center w-full">
        <div>
          <h1 className="font-display font-semibold leading-[.98] text-[42px] sm:text-[56px] md:text-[76px] lg:text-[92px]">
            {lines.map((line, i) => (
              <span key={line} className="hline block">
                <motion.span
                  custom={i}
                  variants={lineVariant}
                  initial="hidden"
                  animate={ready ? "show" : "hidden"}
                  className={i === 1 ? "text-violet-light" : ""}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[420px] text-[15px] leading-relaxed text-white/65 mt-6"
          >
            BuildVaillant is a digital product and AI development studio helping
            businesses design, build, launch and manage websites, software
            products and AI-powered solutions.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex gap-4 flex-wrap mt-8"
          >
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              data-hoverable
              data-label="OPEN →"
              href="#quote"
              className="bg-violet hover:bg-violet-deep text-white px-6 py-4 text-[13px] font-semibold rounded-full inline-flex items-center gap-2 transition-colors"
            >
              Get a Quote →
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              data-hoverable
              href="#featured-work"
              className="border border-white/25 hover:border-violet-light hover:bg-violet/10 text-white px-6 py-3.5 text-[13px] font-semibold rounded-full inline-flex items-center gap-2 transition-colors"
            >
              Explore Our Work →
            </motion.a>
          </motion.div>
        </div>
        <div />
      </div>
      <div
        className="absolute bottom-8 left-6 md:left-8 z-[2] flex items-center gap-2.5 text-[10px] tracking-[0.14em] text-white/50 uppercase transition-opacity"
        style={{ opacity: scrollTop > 100 ? 0 : 1 }}
      >
        <div className="w-9 h-px bg-white/30 relative overflow-hidden">
          <span className="absolute inset-0 bg-violet-light scroll-grow" />
        </div>
        Scroll to explore
      </div>
    </section>
  );
}
