"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [ring, setRing] = useState({ x: -100, y: -100 });
  const [clicking, setClicking] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    let rafId: number;
    const target = { x: -100, y: -100 };

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      target.x = e.clientX;
      target.y = e.clientY;
    };

    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);

    const tick = () => {
      setRing((prev) => ({
        x: prev.x + (target.x - prev.x) * 0.12,
        y: prev.y + (target.y - prev.y) * 0.12,
      }));
      rafId = requestAnimationFrame(tick);
    };

    const onEnter = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest("a, button, [data-cursor='pointer']")) setHovering(true);
    };
    const onLeave = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest("a, button, [data-cursor='pointer']")) setHovering(false);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("mouseover", onEnter);
    window.addEventListener("mouseout", onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("mouseover", onEnter);
      window.removeEventListener("mouseout", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Dot */}
      <motion.div
        className="pointer-events-none fixed z-[99999] rounded-full bg-[#3B82F6]"
        style={{
          width: clicking ? 6 : 8,
          height: clicking ? 6 : 8,
          left: pos.x,
          top: pos.y,
          transform: "translate(-50%, -50%)",
        }}
        transition={{ duration: 0.1 }}
      />
      {/* Ring */}
      <motion.div
        className="pointer-events-none fixed z-[99998] rounded-full border"
        style={{
          width: hovering ? 48 : clicking ? 24 : 32,
          height: hovering ? 48 : clicking ? 24 : 32,
          left: ring.x,
          top: ring.y,
          transform: "translate(-50%, -50%)",
          borderColor: "rgba(59,130,246,0.4)",
          backgroundColor: hovering ? "rgba(59,130,246,0.05)" : "transparent",
          transition: "width 0.2s ease, height 0.2s ease, background-color 0.2s ease",
        }}
      />
    </>
  );
}
