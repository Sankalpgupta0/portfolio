"use client";
import { motion } from "framer-motion";
import { Building2, Calendar, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const koshpalResponsibilities = [
  "Designed SaaS architecture for multi-portal financial wellness platform",
  "Built scalable NestJS backend with modular architecture",
  "Developed Employee, HR, Coach, and Admin portals",
  "Integrated PostgreSQL, Redis, Prisma ORM, and BullMQ job queues",
  "Managed VPS deployments with PM2, Nginx, and production infrastructure",
  "Built SMS transaction synchronization pipelines",
  "Led technical architecture decisions and product roadmap",
];

const koshpalTech = ["NestJS", "PostgreSQL", "Redis", "Prisma", "BullMQ", "React", "TypeScript", "Nginx", "PM2"];

const internResponsibilities = [
  "Built and deployed a trading insights web app with real-time indices and crypto candle updates, enabling 1000+ concurrent users",
  "Implemented authentication, profile management, and watchlists, improving user retention",
  "Deployed on Azure with CI/CD and Git, ensuring 99% uptime and secure access",
];

const internTech = ["React", "Node.js", "Azure", "CI/CD", "Git"];

const nagarroTech = ["Python", "SQL", "Databricks", "Spark", "Azure Data Factory", "Git"];

export function Experience() {
  return (
    <section id="experience" className="section-padding">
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
            <span className="text-[#3B82F6] text-sm font-mono">02.</span>
            <div className="h-px flex-1 bg-[#111111] max-w-[60px]" />
          </div>
          <h2 className="text-4xl font-bold text-white">Experience</h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-[#1a1a1a] hidden md:block" />

          {/* Nagarro */}
          <motion.div
            className="relative md:pl-20"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute left-6 top-8 w-4 h-4 rounded-full bg-[#F59E0B] border-2 border-[#0A0A0A] hidden md:block shadow-lg shadow-amber-500/30" />

            <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8 hover:border-[#222222] transition-colors group">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/20 flex items-center justify-center shrink-0">
                    <Building2 size={20} className="text-[#F59E0B]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-[#F59E0B] transition-colors">
                      Nagarro
                    </h3>
                    <p className="text-[#F59E0B] font-medium text-sm mt-0.5">
                      Data Engineer
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#A1A1AA]">
                  <Calendar size={14} />
                  <span className="font-mono">2026 — Present</span>
                  <Badge variant="amber">Trainee</Badge>
                </div>
              </div>

              <p className="text-[#A1A1AA] mb-6 leading-relaxed">
                Working as a full-time Data Engineer at Nagarro, a global technology services company,
                contributing to client-facing product engineering and software delivery.
              </p>

              <div className="flex flex-wrap gap-2">
                {nagarroTech.map((t) => (
                  <Badge key={t} variant="amber">
                    {t}
                  </Badge>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Koshpal card */}
          <motion.div
            className="relative md:pl-20 mt-6"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Timeline dot */}
            <div className="absolute left-6 top-8 w-4 h-4 rounded-full bg-[#3B82F6] border-2 border-[#0A0A0A] hidden md:block shadow-lg shadow-blue-500/30" />

            <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8 hover:border-[#222222] transition-colors group">
              {/* Company header */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#3B82F6]/10 border border-[#3B82F6]/20 flex items-center justify-center flex-shrink-0">
                    <Building2 size={20} className="text-[#3B82F6]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-[#3B82F6] transition-colors">
                      Koshpal
                    </h3>
                    <p className="text-[#3B82F6] font-medium text-sm mt-0.5">
                      CTO &amp; Co-Founder
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-[#A1A1AA]">
                  <Calendar size={14} />
                  <span className="font-mono">2025 — Present</span>
                  <Badge variant="green">Active</Badge>
                </div>
              </div>

              {/* Description */}
              <p className="text-[#A1A1AA] mb-6 leading-relaxed">
                Leading technical direction and engineering at Koshpal — a financial wellness
                SaaS platform built to help organizations improve employee financial health
                through transaction insights, coaching, and analytics.
              </p>

              {/* Responsibilities */}
              <ul className="space-y-2.5 mb-6">
                {koshpalResponsibilities.map((item, i) => (
                  <motion.li
                    key={i}
                    className="flex items-start gap-2 text-sm text-[#A1A1AA]"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <ChevronRight size={14} className="text-[#3B82F6] mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2">
                {koshpalTech.map((t) => (
                  <Badge key={t} variant="blue">
                    {t}
                  </Badge>
                ))}
              </div>
            </div>
          </motion.div>

          {/* AtiUttam Internship */}
          <motion.div
            className="relative md:pl-20 mt-6"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="absolute left-6 top-8 w-4 h-4 rounded-full bg-[#10B981] border-2 border-[#0A0A0A] hidden md:block shadow-lg shadow-emerald-500/30" />

            <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8 hover:border-[#222222] transition-colors group">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#10B981]/10 border border-[#10B981]/20 flex items-center justify-center shrink-0">
                    <Building2 size={20} className="text-[#10B981]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-[#10B981] transition-colors">
                      AtiUttam
                    </h3>
                    <p className="text-[#10B981] font-medium text-sm mt-0.5">
                      Full Stack Intern
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-[#A1A1AA]">
                  <Calendar size={14} />
                  <span className="font-mono">Jul 2024 — Sep 2024</span>
                  <Badge variant="default">Internship</Badge>
                </div>
              </div>

              <ul className="space-y-2.5 mb-6">
                {internResponsibilities.map((item, i) => (
                  <motion.li
                    key={i}
                    className="flex items-start gap-2 text-sm text-[#A1A1AA]"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <ChevronRight size={14} className="text-[#10B981] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {internTech.map((t) => (
                  <Badge key={t} variant="green">
                    {t}
                  </Badge>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Education entry */}
          <motion.div
            className="relative md:pl-20 mt-6"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="absolute left-6 top-8 w-4 h-4 rounded-full bg-[#8B5CF6] border-2 border-[#0A0A0A] hidden md:block shadow-lg shadow-purple-500/30" />

            <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8 hover:border-[#222222] transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-[#8B5CF6] font-bold text-sm font-mono">BTech</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Bachelor of Technology</h3>
                    <p className="text-[#8B5CF6] font-medium text-sm mt-0.5">
                      Computer Science & Engineering
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-[#A1A1AA]">
                  <Calendar size={14} />
                  <span className="font-mono">2022 — 2026</span>
                  <Badge variant="purple">Completed</Badge>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
