import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-ink text-white pt-20 pb-7 relative overflow-hidden">
      <div className="absolute -bottom-24 left-0 w-full text-center font-display font-bold text-[15vw] leading-none text-white/[.03] whitespace-nowrap pointer-events-none">
        BUILDVAILLANT
      </div>
      <div className="max-w-[1320px] mx-auto px-6 md:px-8 relative z-[2]">
        <div className="flex flex-wrap justify-between gap-11">
          <div>
            <div className="flex items-center gap-2.5 font-display font-semibold text-lg">
              <span className="relative w-8 h-[22px] shrink-0">
                <Image src="/logo-mark.png" alt="BuildVaillant" fill sizes="32px" className="object-contain" />
              </span>
              BUILDVAILLANT 
            </div>
            <p className="mt-3 text-[13px] text-white/50 max-w-[220px] leading-relaxed">
              Digital products. Software. AI.
            </p>
          </div>
          <div className="flex gap-14 flex-wrap">
            <div>
              <h6 className="text-[11px] tracking-[.14em] uppercase text-white/40 mb-3.5">Navigation</h6>
              <a href="#services" className="block text-sm text-white/75 py-1.5 hover:text-violet-light hover:translate-x-1 transition-all">Solutions</a>
              <a href="#featured-work" className="block text-sm text-white/75 py-1.5 hover:text-violet-light hover:translate-x-1 transition-all">Work</a>
              <a href="#process" className="block text-sm text-white/75 py-1.5 hover:text-violet-light hover:translate-x-1 transition-all">Process</a>
              <a href="#about" className="block text-sm text-white/75 py-1.5 hover:text-violet-light hover:translate-x-1 transition-all">About</a>
            </div>
            <div>
              <h6 className="text-[11px] tracking-[.14em] uppercase text-white/40 mb-3.5">Support</h6>
              <a href="#quote" className="block text-sm text-white/75 py-1.5 hover:text-violet-light hover:translate-x-1 transition-all">Get a Quote</a>
              <a href="#top" className="block text-sm text-white/75 py-1.5 hover:text-violet-light hover:translate-x-1 transition-all">365-Day Support</a>
            </div>
            <div>
              <h6 className="text-[11px] tracking-[.14em] uppercase text-white/40 mb-3.5">Contact</h6>
              <a href="mailto:hello@buildvaillant.com" className="block text-sm text-white/75 py-1.5 hover:text-violet-light hover:translate-x-1 transition-all">hello@buildvaillant.com</a>
            </div>
          </div>
        </div>
        <div className="mt-16 pt-6 border-t border-white/10 flex flex-wrap justify-between gap-2 text-[11px] text-white/40">
          <span>© 2026 BuildVaillant. All rights reserved.</span>
          <span>Digital Product + AI Development Studio</span>
        </div>
      </div>
    </footer>
  );
}
