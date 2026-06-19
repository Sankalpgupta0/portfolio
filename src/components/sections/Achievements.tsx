"use client";
import { motion } from "framer-motion";
import {
  Building2,
  Layers,
  Server,
  Code2,
  Zap,
  Database,
} from "lucide-react";
import { ACHIEVEMENTS } from "@/lib/constants";

const ICON_MAP: Record<string, React.FC<{ size?: number; className?: string; style?: React.CSSProperties }>> = {
  building: Building2,
  layers: Layers,
  server: Server,
  code: Code2,
  zap: Zap,
  database: Database,
};

const COLORS = ["#3B82F6", "#10B981", "#8B5CF6", "#F59E0B", "#EC4899", "#06B6D4"];

export function Achievements() {
  return (
    <section id="achievements" className="section-padding">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[#3B82F6] text-sm font-mono">07.</span>
            <div className="h-px flex-1 bg-[#111111] max-w-15" />
          </div>
          <h2 className="text-4xl font-bold text-white">Achievements</h2>
          <p className="text-[#A1A1AA] mt-3 max-w-xl">
            Key milestones and areas of expertise built over time.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ACHIEVEMENTS.map((item, i) => {
            const Icon = ICON_MAP[item.icon] ?? Code2;
            const color = COLORS[i % COLORS.length];

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative bg-[#111111] border border-[#1a1a1a] rounded-2xl p-6 hover:border-[#222222] transition-all overflow-hidden"
                whileHover={{ y: -2 }}
              >
                {/* Subtle glow on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at top left, ${color}08, transparent 60%)`,
                  }}
                />

                {/* Icon */}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{
                    backgroundColor: `${color}15`,
                    border: `1px solid ${color}25`,
                  }}
                >
                  <Icon size={18} style={{ color }} />
                </div>

                <h3 className="font-semibold text-white mb-2 group-hover:text-white transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">
                  {item.description}
                </p>

                {/* Bottom accent line */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-px scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                  style={{ backgroundColor: color }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
