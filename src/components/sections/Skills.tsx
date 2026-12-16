"use client";
import { motion } from "framer-motion";
import { Code2, Server, Database, Cloud, Workflow } from "lucide-react";
import { SKILLS } from "@/lib/constants";
import { SpotlightCard } from "@/components/effects/SpotlightCard";

const CATEGORY_META: Record<
  string,
  { color: string; icon: React.FC<{ size?: number; style?: React.CSSProperties }>; blurb: string }
> = {
  Frontend: { color: "#3B82F6", icon: Code2, blurb: "Interfaces and dashboards" },
  Backend: { color: "#10B981", icon: Server, blurb: "APIs, auth and business logic" },
  Database: { color: "#8B5CF6", icon: Database, blurb: "Data modelling and caching" },
  DevOps: { color: "#F59E0B", icon: Cloud, blurb: "Deploying and running it in production" },
  "Data Engineering": { color: "#EC4899", icon: Workflow, blurb: "Pipelines and analytics" },
};

// Backend first: it's the strongest area and what SDE roles screen for.
const ORDER = ["Backend", "Frontend", "Database", "DevOps", "Data Engineering"];

export function Skills() {
  const categories = ORDER.filter((c) => c in SKILLS);

  return (
    <section id="skills" className="section-padding">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[#3B82F6] text-sm font-mono">05.</span>
            <div className="h-px flex-1 bg-[#111111] max-w-[60px]" />
          </div>
          <h2 className="text-4xl font-bold text-white">Skills</h2>
          <p className="text-[#A1A1AA] mt-3">The stack I use to design, build and ship.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {categories.map((cat, i) => {
            const meta = CATEGORY_META[cat] ?? CATEGORY_META.Backend;
            const Icon = meta.icon;
            const items = SKILLS[cat as keyof typeof SKILLS];
            // Bento layout: two wide cards on top, three below.
            const span = i < 2 ? "lg:col-span-3" : "lg:col-span-2";
            return (
              <motion.div
                key={cat}
                className={span}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <SpotlightCard
                  color={meta.color}
                  className="h-full bg-[#111111] border border-[#1a1a1a] hover:border-[#2a2a2a] rounded-2xl p-6 transition-colors"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${meta.color}15`, border: `1px solid ${meta.color}30` }}
                    >
                      <Icon size={18} style={{ color: meta.color }} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">{cat}</h3>
                      <p className="text-xs text-[#A1A1AA]">{meta.blurb}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {items.map((s) => (
                      <span
                        key={s.name}
                        className="px-3 py-1.5 text-xs font-medium rounded-lg border text-[#D4D4D8] transition-colors hover:text-white"
                        style={{ backgroundColor: `${meta.color}0d`, borderColor: `${meta.color}26` }}
                      >
                        {s.name}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
