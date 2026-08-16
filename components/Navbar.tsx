"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const LINKS = [
  { href: "#services", label: "Solutions" },
  { href: "#work", label: "Products" },
  { href: "#ai", label: "AI" },
  { href: "#featured-work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-[500] transition-all duration-300 text-white ${
          scrolled ? "py-3 bg-ink/75 backdrop-blur-md border-b border-white/10" : "py-6 border-b border-transparent"
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-6 md:px-8 flex items-center justify-between">
          <a href="#top" data-hoverable className="flex items-center gap-2.5 font-display font-semibold text-sm">
            <span className="relative w-8 h-[22px] shrink-0">
              <Image
                src="/logo-mark.png"
                alt="BuildVaillant"
                fill
                sizes="32px"
                className="object-contain"
                priority
              />
            </span>
            BUILDVAILLANT 
          </a>

          <div className="flex items-center gap-3">
            <a
              href="#quote"
              data-hoverable
              data-label="OPEN →"
              className="hidden sm:flex items-center gap-1.5 text-[13px] font-semibold px-4 py-2.5 border border-white/40 rounded-full hover:bg-violet hover:border-violet transition-colors"
            >
              Get a Quote →
            </a>
            <button
              aria-label="Open menu"
              data-hoverable
              className="flex flex-col gap-1.5 w-7 py-1"
              onClick={() => setOpen(true)}
            >
              <span className="h-px bg-white w-full" />
              <span className="h-px bg-white w-full" />
              <span className="h-px bg-white w-3/4 self-end" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[600] bg-ink flex flex-col justify-center px-7"
          >
            <button
              aria-label="Close menu"
              className="absolute top-6 right-6 text-white text-2xl"
              onClick={() => setOpen(false)}
            >
              ✕
            </button>
            <div className="absolute top-6 left-7 flex items-center gap-2.5 font-display font-semibold text-sm text-white">
              <span className="relative w-8 h-[22px] shrink-0">
                <Image src="/logo-mark.png" alt="BuildVaillant" fill sizes="32px" className="object-contain" />
              </span>
              BUILDVAILLANT
            </div>
            {LINKS.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-4xl md:text-5xl font-semibold text-white py-2.5"
              >
                {l.label}
              </motion.a>
            ))}
            <motion.a
              href="#quote"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 + LINKS.length * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-lg text-violet-light"
            >
              Get a Quote →
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
