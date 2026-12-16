"use client";
import { motion } from "framer-motion";
import { ExternalLink, ChevronRight, Star } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import { Badge } from "@/components/ui/badge";
import { PROJECTS } from "@/lib/constants";
import { SpotlightCard } from "@/components/effects/SpotlightCard";

const BADGE_VARIANTS: Record<
  string,
  "default" | "blue" | "green" | "purple" | "amber"
> = {
  NestJS: "blue",
  "Next.js": "default",
  React: "blue",
  PostgreSQL: "green",
  MongoDB: "green",
  Redis: "green",
  TypeScript: "blue",
  "Socket.IO": "purple",
  BullMQ: "purple",
  Prisma: "default",
  "Node.js": "green",
  Express: "default",
  Docker: "blue",
};

export function Projects() {
  const featured = PROJECTS.filter((p) => p.featured);
  const rest = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" className="section-padding">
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
            <span className="text-[#3B82F6] text-sm font-mono">03.</span>
            <div className="h-px flex-1 bg-[#111111] max-w-15" />
          </div>
          <h2 className="text-4xl font-bold text-white">Featured Projects</h2>
          <p className="text-[#A1A1AA] mt-3 max-w-xl">
            Production-ready applications built with scalability and real users in mind.
          </p>
        </motion.div>

        {/* Featured projects — large cards */}
        <div className="space-y-6 mb-6">
          {featured.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <SpotlightCard
                color={project.color}
                className="group bg-[#111111] border border-[#1a1a1a] rounded-2xl overflow-hidden hover:border-[#2a2a2a] transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/40"
              >
                {/* Top accent bar */}
                <div
                  className="h-1 w-full"
                  style={{
                    background: `linear-gradient(90deg, ${project.color}, transparent)`,
                  }}
                />

                <div className="p-8 lg:p-10">
                  <div className="grid lg:grid-cols-5 gap-8">
                    {/* Left — info */}
                    <div className="lg:col-span-3 space-y-5">
                      {/* Title row */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                            style={{ backgroundColor: `${project.color}15`, border: `1px solid ${project.color}25` }}
                          >
                            <span
                              className="text-sm font-bold font-mono"
                              style={{ color: project.color }}
                            >
                              {String(project.id).padStart(2, "0")}
                            </span>
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-white group-hover:text-[#3B82F6] transition-colors">
                              {project.title}
                            </h3>
                            <p className="text-sm text-[#A1A1AA]">{project.subtitle}</p>
                          </div>
                        </div>
                        {i === 0 && (
                          <Badge variant="blue">
                            <Star size={10} />
                            Featured
                          </Badge>
                        )}
                      </div>

                      <p className="text-[#A1A1AA] leading-relaxed">
                        {project.longDescription}
                      </p>

                      {/* Highlight */}
                      <div
                        className="flex items-center gap-2 text-sm rounded-lg p-3"
                        style={{ backgroundColor: `${project.color}08`, border: `1px solid ${project.color}15` }}
                      >
                        <div
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: project.color }}
                        />
                        <span className="font-mono text-xs" style={{ color: project.color }}>
                          {project.highlight}
                        </span>
                      </div>

                      {/* Tech */}
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((t) => (
                          <Badge
                            key={t}
                            variant={BADGE_VARIANTS[t] ?? "default"}
                          >
                            {t}
                          </Badge>
                        ))}
                      </div>

                      {/* Links */}
                      <div className="flex items-center gap-3 pt-1">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm text-[#A1A1AA] hover:text-white transition-colors px-4 py-2 rounded-lg border border-[#222222] hover:border-[#333333]"
                        >
                          <GithubIcon size={14} />
                          GitHub
                        </a>
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-sm text-white px-4 py-2 rounded-lg transition-colors"
                            style={{
                              backgroundColor: `${project.color}20`,
                              border: `1px solid ${project.color}30`,
                            }}
                          >
                            <ExternalLink size={14} />
                            Live Demo
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Right — features */}
                    <div className="lg:col-span-2">
                      <div className="bg-[#0A0A0A] rounded-xl border border-[#1a1a1a] p-5 h-full">
                        <p className="text-xs font-mono text-[#A1A1AA] uppercase tracking-widest mb-4">
                          Features
                        </p>
                        <ul className="space-y-3">
                          {project.features.map((f) => (
                            <li key={f} className="flex items-start gap-2.5 text-sm text-[#A1A1AA]">
                              <ChevronRight
                                size={12}
                                className="mt-0.5 shrink-0"
                                style={{ color: project.color }}
                              />
                              {f}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Other projects — grid */}
        {rest.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {rest.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-[#111111] border border-[#1a1a1a] rounded-xl p-6 hover:border-[#222222] transition-all hover:shadow-lg hover:shadow-black/20"
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${project.color}15`, border: `1px solid ${project.color}25` }}
                >
                  <span className="text-xs font-bold font-mono" style={{ color: project.color }}>
                    {String(project.id).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="font-bold text-white mb-1 group-hover:text-[#3B82F6] transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs text-[#A1A1AA] mb-3">{project.subtitle}</p>
                <p className="text-sm text-[#A1A1AA] mb-4 leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech.slice(0, 3).map((t) => (
                    <Badge key={t} variant="default" className="text-xs">
                      {t}
                    </Badge>
                  ))}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-[#A1A1AA] hover:text-white transition-colors"
                >
                  <GithubIcon size={12} />
                  View Code
                </a>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
