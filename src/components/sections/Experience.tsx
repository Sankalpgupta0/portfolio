"use client";
import { motion } from "framer-motion";
import { Building2, Calendar, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const koshpalResponsibilities = [
  "Built 80+ REST APIs in Node.js/TypeScript for a multi-tenant SaaS platform covering authentication, financial insights, consultation scheduling and admin workflows",
  "Designed a multi-tenant RBAC architecture serving Employee, HR, Coach and Admin portals from one shared, modular backend with JWT authentication and role-based authorization",
  "Reduced onboarding latency by moving bulk employee imports to asynchronous processing with BullMQ and Redis",
  "Owned the production backend on Linux with Docker, PM2, Nginx, PostgreSQL and Redis, handling SSL, environment configuration, logging and production debugging",
];

const koshpalTech = ["Node.js", "TypeScript", "NestJS", "Prisma", "PostgreSQL", "Redis", "BullMQ", "Docker", "Nginx", "PM2"];

const internResponsibilities = [
  "Built and deployed a trading insights web app with real-time indices and crypto candle updates, enabling 1000+ concurrent users",
  "Implemented authentication, profile management, and watchlists, improving user retention",
  "Deployed on Azure with CI/CD and Git, ensuring 99% uptime and secure access",
];

const internTech = ["React", "Node.js", "Azure", "CI/CD", "Git"];

const nagarroResponsibilities = [
  "Developed and optimized production backend APIs in Python/FastAPI and REST services for SupplyView.ai and PowerBridge, supporting scalable application and data workflows",
  "Optimized API logic and SQL queries to improve response times and cut unnecessary processing overhead",
  "Built data pipelines for ingestion, transformation and validation using Databricks and SQL, improving data quality and consistency for downstream applications",
];

const nagarroTech = ["Python", "FastAPI", "REST APIs", "SQL", "Databricks", "Spark", "Azure Data Factory", "Git"];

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
                      Associate Engineer Trainee
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#A1A1AA]">
                  <Calendar size={14} />
                  <span className="font-mono">Jan 2026 — Sep 2026</span>
                  <Badge variant="amber">Full-time</Badge>
                </div>
              </div>

              <ul className="space-y-2.5 mb-6">
                {nagarroResponsibilities.map((item, i) => (
                  <motion.li
                    key={i}
                    className="flex items-start gap-2 text-sm text-[#A1A1AA]"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <ChevronRight size={14} className="text-[#F59E0B] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>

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
                      Full Stack Developer
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-[#A1A1AA]">
                  <Calendar size={14} />
                  <span className="font-mono">Jul 2025 — Dec 2025</span>
                  <Badge variant="green">Full-time</Badge>
                </div>
              </div>

              {/* Description */}
              <p className="text-[#A1A1AA] mb-6 leading-relaxed">
                Built and owned the backend of Koshpal, a multi-tenant financial wellness SaaS
                platform that helps organizations improve employee financial health through
                transaction insights, coaching and analytics.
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

              <div className="flex flex-wrap gap-4 mb-6 text-sm">
                <a
                  href="https://drive.google.com/file/d/1K_iakVAX5egD0KLI5PKYLujqLiJ-UPMx/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#10B981] hover:underline"
                >
                  Letter of Recommendation ↗
                </a>
                <a
                  href="https://drive.google.com/file/d/1A5hiBRSe-U_jR9YH0fQC_Ih6OWG_Eatq/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#10B981] hover:underline"
                >
                  Certificate ↗
                </a>
              </div>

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
                    <h3 className="text-xl font-bold text-white">
                      The LNM Institute of Information Technology, Jaipur
                    </h3>
                    <p className="text-[#8B5CF6] font-medium text-sm mt-0.5">
                      B.Tech in Communication and Computer Engineering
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
