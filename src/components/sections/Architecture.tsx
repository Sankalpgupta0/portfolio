"use client";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

const LAYERS = [
  {
    label: "Client Layer",
    sublabel: "React / Next.js",
    description: "UI portals for Employee, HR, Coach & Admin",
    color: "#3B82F6",
    icon: "⬡",
  },
  {
    label: "API Gateway",
    sublabel: "NestJS REST APIs",
    description: "Guards, interceptors, JWT authentication",
    color: "#8B5CF6",
    icon: "⬡",
  },
  {
    label: "Cache Layer",
    sublabel: "Redis",
    description: "Session caching, rate limiting, fast reads",
    color: "#DC382D",
    icon: "⬡",
  },
  {
    label: "Database",
    sublabel: "PostgreSQL + Prisma",
    description: "Relational data, transactions, migrations",
    color: "#336791",
    icon: "⬡",
  },
  {
    label: "Queue Workers",
    sublabel: "BullMQ",
    description: "SMS sync, async jobs, background tasks",
    color: "#10B981",
    icon: "⬡",
  },
  {
    label: "Infrastructure",
    sublabel: "Nginx + PM2 + VPS",
    description: "Reverse proxy, process management, deploy",
    color: "#F59E0B",
    icon: "⬡",
  },
];

export function Architecture() {
  return (
    <section id="architecture" className="section-padding">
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
            <span className="text-[#3B82F6] text-sm font-mono">04.</span>
            <div className="h-px flex-1 bg-[#111111] max-w-[60px]" />
          </div>
          <h2 className="text-4xl font-bold text-white">System Architecture</h2>
          <p className="text-[#A1A1AA] mt-3 max-w-xl">
            How I design and layer production systems — from client to infrastructure.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Architecture diagram */}
          <motion.div
            className="space-y-0"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {LAYERS.map((layer, i) => (
              <div key={layer.label}>
                <motion.div
                  className="relative group bg-[#111111] border border-[#1a1a1a] rounded-xl p-5 flex items-center gap-4 hover:border-opacity-60 transition-all"
                  style={{}}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  whileHover={{
                    borderColor: `${layer.color}40`,
                    backgroundColor: `${layer.color}05`,
                  }}
                >
                  {/* Left accent */}
                  <div
                    className="w-1 h-full absolute left-0 top-0 rounded-l-xl opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ backgroundColor: layer.color }}
                  />

                  {/* Icon */}
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      backgroundColor: `${layer.color}15`,
                      border: `1px solid ${layer.color}25`,
                    }}
                  >
                    <span className="font-bold font-mono text-xs" style={{ color: layer.color }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white text-sm">{layer.label}</span>
                      <span
                        className="text-xs font-mono px-2 py-0.5 rounded-md"
                        style={{
                          backgroundColor: `${layer.color}15`,
                          color: layer.color,
                        }}
                      >
                        {layer.sublabel}
                      </span>
                    </div>
                    <p className="text-xs text-[#A1A1AA] mt-0.5">{layer.description}</p>
                  </div>

                  {/* Data flow pulse */}
                  <motion.div
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: layer.color }}
                    animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.1, 0.8] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.3,
                      ease: "easeInOut",
                    }}
                  />
                </motion.div>

                {/* Connector arrow */}
                {i < LAYERS.length - 1 && (
                  <div className="flex items-center justify-center py-1.5">
                    <motion.div
                      animate={{ y: [0, 3, 0], opacity: [0.3, 0.8, 0.3] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        delay: i * 0.2,
                        ease: "easeInOut",
                      }}
                    >
                      <ArrowDown size={14} className="text-[#333333]" />
                    </motion.div>
                  </div>
                )}
              </div>
            ))}
          </motion.div>

          {/* Right panel — principles */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white">
                Built for scale, not just for now.
              </h3>
              <p className="text-[#A1A1AA] leading-relaxed">
                Every system I design starts with clear boundaries. The separation
                between caching, business logic, and persistence isn&apos;t
                over-engineering — it&apos;s what makes systems maintainable as they grow.
              </p>
            </div>

            {/* Design principles */}
            <div className="space-y-3">
              {[
                {
                  title: "Queue-First for Heavy Work",
                  desc: "Long-running tasks go through BullMQ to keep APIs responsive.",
                  color: "#3B82F6",
                },
                {
                  title: "Cache Strategically",
                  desc: "Redis sits in front of expensive reads — session data, computed results.",
                  color: "#DC382D",
                },
                {
                  title: "Database as Source of Truth",
                  desc: "PostgreSQL with Prisma ensures type-safe, migrated, auditable data.",
                  color: "#336791",
                },
                {
                  title: "Infrastructure as Code",
                  desc: "Nginx configs, PM2 ecosystems, and deploy scripts are version-controlled.",
                  color: "#10B981",
                },
              ].map((p) => (
                <div
                  key={p.title}
                  className="flex items-start gap-3 p-4 bg-[#111111] rounded-xl border border-[#1a1a1a]"
                >
                  <div
                    className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                    style={{ backgroundColor: p.color }}
                  />
                  <div>
                    <p className="text-sm font-medium text-white">{p.title}</p>
                    <p className="text-xs text-[#A1A1AA] mt-0.5">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
