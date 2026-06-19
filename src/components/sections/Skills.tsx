"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SKILLS } from "@/lib/constants";

const CATEGORY_COLORS: Record<string, string> = {
  Frontend: "#3B82F6",
  Backend: "#10B981",
  Database: "#8B5CF6",
  DevOps: "#F59E0B",
  "Data Engineering": "#EC4899",
};

export function Skills() {
  const categories = Object.keys(SKILLS);
  const [active, setActive] = useState(categories[0]);

  const skills = SKILLS[active as keyof typeof SKILLS];
  const color = CATEGORY_COLORS[active] ?? "#3B82F6";

  return (
    <section id="skills" className="section-padding">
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
            <span className="text-[#3B82F6] text-sm font-mono">05.</span>
            <div className="h-px flex-1 bg-[#111111] max-w-[60px]" />
          </div>
          <h2 className="text-4xl font-bold text-white">Skills</h2>
          <p className="text-[#A1A1AA] mt-3">Technologies I work with daily.</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Category selector */}
          <motion.div
            className="space-y-1"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {categories.map((cat) => {
              const c = CATEGORY_COLORS[cat] ?? "#3B82F6";
              const isActive = cat === active;
              return (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className="w-full text-left px-4 py-3 rounded-xl transition-all duration-200 flex items-center gap-3 group"
                  style={{
                    backgroundColor: isActive ? `${c}10` : "transparent",
                    border: isActive ? `1px solid ${c}25` : "1px solid transparent",
                  }}
                >
                  <div
                    className="w-2 h-2 rounded-full flex-shrink-0 transition-all duration-200"
                    style={{ backgroundColor: isActive ? c : "#333333" }}
                  />
                  <span
                    className="text-sm font-medium transition-colors"
                    style={{ color: isActive ? c : "#A1A1AA" }}
                  >
                    {cat}
                  </span>
                  <span
                    className="ml-auto text-xs font-mono transition-colors"
                    style={{ color: isActive ? c : "#555555" }}
                  >
                    {SKILLS[cat as keyof typeof SKILLS].length}
                  </span>
                </button>
              );
            })}
          </motion.div>

          {/* Skills panel */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-6 space-y-5"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-white">{active}</h3>
                  <span className="text-xs font-mono text-[#A1A1AA]">
                    {skills.length} technologies
                  </span>
                </div>

                {skills.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-white font-medium">{skill.name}</span>
                      <span className="text-xs font-mono text-[#A1A1AA]">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1.5 bg-[#1a1a1a] rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.8, delay: i * 0.06, ease: "easeOut" }}
                      />
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* All skills grid */}
        <motion.div
          className="mt-12 pt-12 border-t border-[#111111]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-mono text-[#A1A1AA] uppercase tracking-widest mb-6">
            All Technologies
          </p>
          <div className="flex flex-wrap gap-2">
            {Object.entries(SKILLS)
              .flatMap(([cat, items]) =>
                items.map((s) => ({ ...s, cat }))
              )
              .map((skill) => (
                <motion.div
                  key={`${skill.cat}-${skill.name}`}
                  className="px-3 py-1.5 text-xs rounded-lg border transition-all duration-200 cursor-default"
                  style={{
                    backgroundColor: `${CATEGORY_COLORS[skill.cat] ?? "#3B82F6"}08`,
                    borderColor: `${CATEGORY_COLORS[skill.cat] ?? "#3B82F6"}20`,
                    color: "#A1A1AA",
                  }}
                  whileHover={{
                    color: CATEGORY_COLORS[skill.cat] ?? "#3B82F6",
                    borderColor: `${CATEGORY_COLORS[skill.cat] ?? "#3B82F6"}40`,
                    scale: 1.04,
                  }}
                >
                  {skill.name}
                </motion.div>
              ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
