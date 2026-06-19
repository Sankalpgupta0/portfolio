"use client";
import { motion } from "framer-motion";
import { Star, GitFork, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import { Badge } from "@/components/ui/badge";
import { GITHUB_URL, GITHUB_USERNAME } from "@/lib/constants";

// Static GitHub data — replace with real API if desired
const REPOS = [
  {
    name: "koshpal-backend",
    url: `https://github.com/Sankalpgupta0/Koshpal_backend`,
    description: "NestJS backend for the Koshpal financial wellness platform.",
    stars: 0,
    forks: 0,
    language: "TypeScript",
    color: "#3178C6",
  },
  {
    name: "video-hosting-platform",
    url: `https://github.com/Sankalpgupta0/Video-Tube`,
    description: "Scalable video-sharing platform with uploads and streaming.",
    stars: 2,
    forks: 1,
    language: "JavaScript",
    color: "#F7DF1E",
  },
  {
    name: "realtime-chat-app",
    url: `https://github.com/Sankalpgupta0/ConvoHub-Server`,
    description: "Real-time chat with Socket.IO, rooms and presence tracking.",
    stars: 3,
    forks: 0,
    language: "TypeScript",
    color: "#3178C6",
  },
  {
    name: "placement-insights",
    url: `https://github.com/orgs/TPC-Portal/repositories`,
    description: "Analytics portal for college placement trends and data.",
    stars: 1,
    forks: 0,
    language: "JavaScript",
    color: "#F7DF1E",
  },
];

const LANGS = [
  { name: "TypeScript", pct: 45, color: "#3178C6" },
  { name: "JavaScript", pct: 30, color: "#F7DF1E" },
  { name: "Python", pct: 12, color: "#3776AB" },
  { name: "SQL", pct: 8, color: "#CC2927" },
  { name: "Other", pct: 5, color: "#333333" },
];

// Simulated contribution heatmap
const WEEKS = 26;
const DAYS = 7;

function fakeActivity(week: number, day: number): number {
  const seed = (week * 7 + day) * 13 + 7;
  const v = ((seed * 1664525 + 1013904223) & 0x7fffffff) / 0x7fffffff;
  if (v < 0.5) return 0;
  if (v < 0.7) return 1;
  if (v < 0.85) return 2;
  if (v < 0.95) return 3;
  return 4;
}

const LEVEL_COLORS = ["#1a1a1a", "#164e63", "#0e7490", "#0891b2", "#22d3ee"];

export function GitHub() {
  return (
    <section id="github" className="section-padding">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="mb-16 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[#3B82F6] text-sm font-mono">06.</span>
              <div className="h-px flex-1 bg-[#111111] max-w-15" />
            </div>
            <h2 className="text-4xl font-bold text-white">GitHub Activity</h2>
            <p className="text-[#A1A1AA] mt-3">Contributions and open-source work.</p>
          </div>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#222222] hover:border-[#333333] text-sm text-[#A1A1AA] hover:text-white transition-all self-start sm:self-auto"
          >
            <GithubIcon size={14} />
            @{GITHUB_USERNAME}
            <ExternalLink size={12} />
          </a>
        </motion.div>

        {/* Contribution heatmap */}
        <motion.div
          className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-mono text-[#A1A1AA] uppercase tracking-widest mb-4">
            Contribution Activity
          </p>
          <div className="overflow-x-auto">
            <div className="flex gap-1 min-w-max">
              {Array.from({ length: WEEKS }, (_, week) => (
                <div key={week} className="flex flex-col gap-1">
                  {Array.from({ length: DAYS }, (_, day) => {
                    const level = fakeActivity(week, day);
                    return (
                      <motion.div
                        key={day}
                        className="w-3 h-3 rounded-sm"
                        style={{ backgroundColor: LEVEL_COLORS[level] }}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: (week * 7 + day) * 0.001 }}
                        title={`Level ${level}`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2 mt-3">
            <span className="text-xs text-[#A1A1AA]">Less</span>
            {LEVEL_COLORS.map((c, i) => (
              <div key={i} className="w-3 h-3 rounded-sm" style={{ backgroundColor: c }} />
            ))}
            <span className="text-xs text-[#A1A1AA]">More</span>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Language breakdown */}
          <motion.div
            className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-6"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xs font-mono text-[#A1A1AA] uppercase tracking-widest mb-5">
              Most Used Languages
            </p>
            {/* Bar */}
            <div className="flex h-2 rounded-full overflow-hidden mb-5">
              {LANGS.map((l) => (
                <motion.div
                  key={l.name}
                  style={{ backgroundColor: l.color, width: `${l.pct}%` }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${l.pct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
              ))}
            </div>
            <div className="space-y-2.5">
              {LANGS.map((l) => (
                <div key={l.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: l.color }} />
                    <span className="text-[#A1A1AA]">{l.name}</span>
                  </div>
                  <span className="text-white font-mono text-xs">{l.pct}%</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Repository cards */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
            {REPOS.map((repo, i) => (
              <motion.a
                key={repo.name}
                href={`${repo.url}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#111111] border border-[#1a1a1a] rounded-xl p-5 hover:border-[#222222] transition-all group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.01 }}
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <GithubIcon size={14} className="text-[#A1A1AA]" />
                    <span className="text-sm font-medium text-white group-hover:text-[#3B82F6] transition-colors truncate">
                      {repo.name}
                    </span>
                  </div>
                  <ExternalLink size={12} className="text-[#444444] group-hover:text-[#A1A1AA] transition-colors shrink-0" />
                </div>

                <p className="text-xs text-[#A1A1AA] mb-4 leading-relaxed line-clamp-2">
                  {repo.description}
                </p>

                <div className="flex items-center gap-3 text-xs text-[#A1A1AA]">
                  <div className="flex items-center gap-1">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: repo.color }} />
                    {repo.language}
                  </div>
                  {repo.stars > 0 && (
                    <div className="flex items-center gap-1">
                      <Star size={10} />
                      {repo.stars}
                    </div>
                  )}
                  {repo.forks > 0 && (
                    <div className="flex items-center gap-1">
                      <GitFork size={10} />
                      {repo.forks}
                    </div>
                  )}
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
