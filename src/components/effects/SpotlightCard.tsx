"use client";
import { useRef } from "react";
import { cn } from "@/lib/utils";

/** Card with a soft radial glow that follows the pointer. */
export function SpotlightCard({
  children,
  className,
  color = "#3B82F6",
}: {
  children: React.ReactNode;
  className?: string;
  color?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - r.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - r.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={cn("spotlight-card relative", className)}
      style={{ "--spot-color": `${color}26` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
