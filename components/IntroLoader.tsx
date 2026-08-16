"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function IntroLoader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const iv = setInterval(() => {
      setProgress((p) => {
        const next = p + Math.random() * 24;
        return next >= 100 ? 100 : next;
      });
    }, 110);
    const t = setTimeout(() => {
      setDone(true);
      onDone();
      clearInterval(iv);
    }, 2200);
    return () => {
      clearInterval(iv);
      clearTimeout(t);
    };
  }, [onDone]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[10000] bg-white flex items-center justify-center"
          initial={{ clipPath: "inset(0 0 0 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col items-center gap-8 px-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.22, 0.61, 0.36, 1], delay: 0.1 }}
              className="relative w-[78vw] max-w-[440px] sm:max-w-[480px] aspect-[407/371]"
            >
              <Image
                src="/logo-full.png"
                alt="BuildVaillant — Tech Partner"
                fill
                sizes="(max-width: 640px) 78vw, 480px"
                className="object-contain"
                priority
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.05 }}
              className="w-[150px] h-px bg-black/10 relative overflow-hidden"
            >
              <span
                className="absolute left-0 top-0 h-full bg-violet transition-[width] duration-200 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
