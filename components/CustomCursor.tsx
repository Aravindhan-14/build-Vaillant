"use client";
import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovered, setHovered] = useState(false);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const isTouch = window.matchMedia("(max-width: 900px)").matches;
    if (isTouch) return;

    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove);

    const attach = () => {
      document.querySelectorAll<HTMLElement>("[data-hoverable]").forEach((el) => {
        el.addEventListener("mouseenter", () => {
          setHovered(true);
          setLabel(el.dataset.label || "");
        });
        el.addEventListener("mouseleave", () => {
          setHovered(false);
          setLabel("");
        });
      });
    };
    attach();
    const obs = new MutationObserver(attach);
    obs.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      obs.disconnect();
    };
  }, []);

  return (
    <div
      className="hidden md:flex fixed top-0 left-0 z-[9999] pointer-events-none items-center justify-center rounded-full transition-all duration-200"
      style={{
        left: pos.x,
        top: pos.y,
        transform: "translate(-50%,-50%)",
        width: hovered ? 70 : 10,
        height: hovered ? 70 : 10,
        background: hovered ? "transparent" : "#0b0b10",
        border: hovered ? "1px solid #fff" : "none",
        mixBlendMode: "difference",
      }}
    >
      <span
        className="text-[10px] font-semibold uppercase tracking-wider text-white"
        style={{ opacity: hovered && label ? 1 : 0, mixBlendMode: "normal" }}
      >
        {label}
      </span>
    </div>
  );
}
