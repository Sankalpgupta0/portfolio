"use client";
import { motion } from "framer-motion";

const CORE = [
  { label: "NestJS", color: "#E0234E" },
  { label: "PostgreSQL", color: "#336791" },
  { label: "Redis", color: "#DC382D" },
  { label: "React", color: "#61DAFB" },
];

const ORBIT1 = [
  { label: "TypeScript", color: "#3178C6", angle: 0 },
  { label: "Node.js", color: "#339933", angle: 90 },
  { label: "Docker", color: "#2496ED", angle: 180 },
  { label: "Prisma", color: "#2D3748", angle: 270 },
];

const ORBIT2 = [
  { label: "Next.js", color: "#FFFFFF", angle: 45 },
  { label: "BullMQ", color: "#A855F7", angle: 135 },
  { label: "Nginx", color: "#009900", angle: 225 },
  { label: "MongoDB", color: "#47A248", angle: 315 },
];

function OrbitDot({
  label,
  color,
  angle,
  radius,
  duration,
  clockwise = true,
}: {
  label: string;
  color: string;
  angle: number;
  radius: number;
  duration: number;
  clockwise?: boolean;
}) {
  return (
    <motion.div
      className="absolute top-1/2 left-1/2"
      style={{ width: 0, height: 0 }}
      animate={{ rotate: clockwise ? 360 : -360 }}
      transition={{ duration, repeat: Infinity, ease: "linear" }}
    >
      <motion.div
        style={{
          position: "absolute",
          left: `${radius}px`,
          top: 0,
          transform: `rotate(${angle}deg) translateX(${radius}px) translateY(-50%) rotate(-${angle}deg)`,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <motion.div
          className="relative flex items-center justify-center"
          style={{ rotate: clockwise ? -360 : 360 }}
          animate={{ rotate: clockwise ? -360 : 360 }}
          transition={{ duration, repeat: Infinity, ease: "linear" }}
        >
          <div
            className="w-8 h-8 rounded-lg border flex items-center justify-center"
            style={{
              backgroundColor: `${color}15`,
              borderColor: `${color}40`,
            }}
          >
            <span
              className="text-[8px] font-mono font-bold leading-none text-center"
              style={{ color }}
            >
              {label.slice(0, 4)}
            </span>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function TechOrbit() {
  return (
    <div className="relative w-[480px] h-[480px]">
      {/* Orbit rings */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-72 h-72 rounded-full border border-[#222222]" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-44 h-44 rounded-full border border-[#333333]" />
      </div>

      {/* Center core */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="relative w-24 h-24 rounded-2xl border border-[#3B82F6]/30 bg-[#111111] flex items-center justify-center"
          animate={{ boxShadow: ["0 0 20px rgba(59,130,246,0.1)", "0 0 40px rgba(59,130,246,0.2)", "0 0 20px rgba(59,130,246,0.1)"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-2xl font-bold text-[#3B82F6] font-mono">SG</span>
          <motion.div
            className="absolute inset-0 rounded-2xl border border-[#3B82F6]/20"
            animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </div>

      {/* Inner orbit dots (orbit 1) */}
      {ORBIT1.map((dot) => {
        const rad = (dot.angle * Math.PI) / 180;
        const r = 88; // half of 176px ring
        const x = Math.cos(rad) * r;
        const y = Math.sin(rad) * r;
        return (
          <div
            key={dot.label}
            className="absolute top-1/2 left-1/2 flex items-center justify-center"
            style={{ transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))` }}
          >
            <motion.div
              className="w-10 h-10 rounded-xl border flex items-center justify-center"
              style={{
                backgroundColor: `${dot.color}15`,
                borderColor: `${dot.color}40`,
              }}
              whileHover={{ scale: 1.2 }}
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 2 + dot.angle * 0.01, repeat: Infinity, delay: dot.angle * 0.01 }}
            >
              <span className="text-[9px] font-mono font-bold" style={{ color: dot.color }}>
                {dot.label.slice(0, 4)}
              </span>
            </motion.div>
          </div>
        );
      })}

      {/* Outer orbit dots (orbit 2) */}
      {ORBIT2.map((dot) => {
        const rad = (dot.angle * Math.PI) / 180;
        const r = 144;
        const x = Math.cos(rad) * r;
        const y = Math.sin(rad) * r;
        return (
          <div
            key={dot.label}
            className="absolute top-1/2 left-1/2 flex items-center justify-center"
            style={{ transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))` }}
          >
            <motion.div
              className="w-12 h-12 rounded-xl border flex flex-col items-center justify-center gap-0.5"
              style={{
                backgroundColor: `${dot.color === "#FFFFFF" ? "#FFFFFF" : dot.color}10`,
                borderColor: `${dot.color === "#FFFFFF" ? "#FFFFFF" : dot.color}25`,
              }}
              whileHover={{ scale: 1.15 }}
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 2.5 + dot.angle * 0.005, repeat: Infinity, delay: dot.angle * 0.008 }}
            >
              <span
                className="text-[8px] font-mono font-bold leading-none"
                style={{ color: dot.color === "#FFFFFF" ? "#E4E4E7" : dot.color }}
              >
                {dot.label.slice(0, 5)}
              </span>
            </motion.div>
          </div>
        );
      })}

      {/* Rotating ring indicator */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <div className="relative w-72 h-72">
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#3B82F6]"
            style={{ boxShadow: "0 0 8px #3B82F6" }}
          />
        </div>
      </motion.div>

      {/* Counter-rotating indicator */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        <div className="relative w-44 h-44">
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#8B5CF6]"
            style={{ boxShadow: "0 0 6px #8B5CF6" }}
          />
        </div>
      </motion.div>
    </div>
  );
}
