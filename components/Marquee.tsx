export default function Marquee() {
  const text = "DIGITAL PRODUCTS · AI SOLUTIONS · WEB APPLICATIONS · SAAS · AUTOMATION · 365-DAY SUPPORT ·";
  return (
    <div className="bg-violet text-white py-4 overflow-hidden">
      <div className="flex gap-12 whitespace-nowrap marquee-track">
        <span className="font-display text-[15px] font-semibold flex items-center gap-12">{text}</span>
        <span className="font-display text-[15px] font-semibold flex items-center gap-12">{text}</span>
      </div>
    </div>
  );
}
