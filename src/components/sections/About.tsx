"use client";
import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Briefcase, Code2, Sparkles, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const focus = [
  "Scalable Backend Systems",
  "SaaS Architecture",
  "Node.js, Express & NestJS",
  "TypeScript & React",
  "PostgreSQL & Redis",
  "Cloud Infrastructure",
  "Real-time Applications",
  "Data Engineering",
];

const floatingBadges = [
  { label: "NestJS",      color: "#E0234E", top: "8%",   left: "-8%",  duration: 2.6, delay: 0    },
  { label: "PostgreSQL",  color: "#336791", top: "30%",  right: "-12%", duration: 3.1, delay: 0.4  },
  { label: "React",       color: "#61DAFB", bottom: "25%", left: "-10%", duration: 2.8, delay: 0.9  },
  { label: "TypeScript",  color: "#3178C6", bottom: "8%", right: "-8%", duration: 3.4, delay: 0.2  },
];

function ProfilePhoto() {
  const [errored, setErrored] = useState(false);

  return (
    <div className="relative w-72 h-72 mx-auto lg:mx-0">
      {/* Outer glow ring */}
      <motion.div
        className="absolute inset-0 rounded-3xl"
        style={{
          background:
            "linear-gradient(135deg, rgba(59,130,246,0.3), rgba(139,92,246,0.3))",
          filter: "blur(24px)",
        }}
        animate={{ opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Spinning border ring */}
      <motion.div
        className="absolute -inset-1 rounded-3xl"
        style={{
          background:
            "conic-gradient(from 0deg, #3B82F6, #8B5CF6, #10B981, #3B82F6)",
          padding: "2px",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      >
        <div className="w-full h-full rounded-3xl bg-[#0A0A0A]" />
      </motion.div>

      {/* Photo or fallback */}
      <div className="absolute inset-1 rounded-3xl overflow-hidden bg-gradient-to-br from-[#111111] to-[#1a1a1a] border border-white/5">
        {!errored ? (
          <Image
            src="/photo.png"
            alt="Sankalp Gupta"
            fill
            className="object-cover object-center"
            onError={() => setErrored(true)}
            priority
          />
        ) : (
          /* Fallback — stylised initials */
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 select-none">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#3B82F6]/20 to-[#8B5CF6]/20 border border-[#3B82F6]/30 flex items-center justify-center">
              <span className="text-4xl font-bold text-[#3B82F6] font-mono tracking-tighter">
                SG
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Floating skill badges */}
      {floatingBadges.map((b) => (
        <motion.div
          key={b.label}
          className="absolute px-2.5 py-1 text-xs font-mono font-semibold rounded-full border backdrop-blur-md z-10"
          style={{
            top: b.top,
            left: b.left,
            right: (b as { right?: string }).right,
            bottom: (b as { bottom?: string }).bottom,
            backgroundColor: `${b.color}18`,
            borderColor: `${b.color}40`,
            color: b.color,
          }}
          animate={{ y: [0, -5, 0] }}
          transition={{
            duration: b.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: b.delay,
          }}
        >
          {b.label}
        </motion.div>
      ))}

      {/* Status dot */}
      <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-[#111111] border border-[#222222] rounded-full px-3 py-1 z-10">
        <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
        <span className="text-xs text-[#10B981] font-mono">Open to SDE roles</span>
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="section-padding">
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
            <span className="text-[#3B82F6] text-sm font-mono">01.</span>
            <div className="h-px flex-1 bg-[#111111] max-w-15" />
          </div>
          <h2 className="text-4xl font-bold text-white">About Me</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — photo */}
          <motion.div
            className="flex justify-center lg:justify-start"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <ProfilePhoto />
          </motion.div>

          {/* Right — content */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {/* Quick identity chips */}
            <div className="flex flex-wrap gap-2">
              {[
                { icon: Briefcase, label: "Full-Stack Engineer", color: "#F59E0B" },
                { icon: Code2, label: "Node.js · TypeScript · React", color: "#8B5CF6" },
                { icon: MapPin, label: "India", color: "#10B981" },
              ].map((chip) => (
                <div
                  key={chip.label}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs"
                  style={{
                    backgroundColor: `${chip.color}10`,
                    borderColor: `${chip.color}30`,
                    color: chip.color,
                  }}
                >
                  <chip.icon size={11} />
                  {chip.label}
                </div>
              ))}
            </div>

            {/* Bio */}
            <div className="space-y-4">
              <p className="text-[#A1A1AA] leading-relaxed text-lg">
                I&apos;m{" "}
                <span className="text-white font-semibold">Sankalp Gupta</span> — a software
                engineer who builds full-stack web applications, REST APIs and the
                infrastructure they run on.
              </p>
              <p className="text-[#A1A1AA] leading-relaxed">
                At{" "}
                <span className="text-[#8B5CF6] font-medium">Koshpal</span> I owned a
                multi-tenant SaaS backend end to end, from architecture and API design to
                Linux/Docker deployment and production debugging. Now at{" "}
                <span className="text-white font-medium">Nagarro</span>, I build Python/FastAPI
                services and SQL/Databricks data pipelines.
              </p>
              <p className="text-[#A1A1AA] leading-relaxed">
                I specialize in{" "}
                <span className="text-white font-medium">
                  Node.js, TypeScript, NestJS, React, PostgreSQL and Redis
                </span>
                , and cloud infrastructure — systems that handle real users, real load, and
                real business logic.
              </p>
            </div>

            {/* Callout box */}
            <div className="flex items-start gap-3 p-4 bg-[#3B82F6]/5 border border-[#3B82F6]/15 rounded-xl">
              <Sparkles size={16} className="text-[#3B82F6] mt-0.5 shrink-0" />
              <p className="text-sm text-[#A1A1AA]">
                If you need someone who has shipped production software used by real users —
                not just side projects —{" "}
                <button
                  onClick={() =>
                    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="text-[#3B82F6] hover:underline font-medium"
                >
                  let&apos;s talk
                </button>
                .
              </p>
            </div>

            {/* Focus tags */}
            <div className="space-y-3">
              <p className="text-xs text-[#555] uppercase tracking-widest font-mono">
                What I work with
              </p>
              <div className="flex flex-wrap gap-2">
                {focus.map((item) => (
                  <Badge key={item} variant="default">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={() =>
                document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })
              }
              className="flex items-center gap-2 text-sm text-[#A1A1AA] hover:text-white transition-colors group"
            >
              See my work
              <ArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
