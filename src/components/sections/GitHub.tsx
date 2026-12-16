"use client";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import { GITHUB_URL, GITHUB_USERNAME } from "@/lib/constants";

const REPOS = [
  {
    name: "koshpal-backend",
    url: `https://github.com/Sankalpgupta0/Koshpal_backend`,
    description: "NestJS backend for the Koshpal financial wellness platform.",
    language: "TypeScript",
    color: "#3178C6",
  },
  {
    name: "video-hosting-platform",
    url: `https://github.com/Sankalpgupta0/Video-Tube`,
    description: "Scalable video-sharing platform with uploads and streaming.",
    language: "JavaScript",
    color: "#F7DF1E",
  },
  {
    name: "realtime-chat-app",
    url: `https://github.com/Sankalpgupta0/ConvoHub-Server`,
    description: "Real-time chat with Socket.IO, rooms and presence tracking.",
    language: "TypeScript",
    color: "#3178C6",
  },
  {
    name: "placement-insights",
    url: `https://github.com/orgs/TPC-Portal/repositories`,
    description: "Analytics portal for college placement trends and data.",
    language: "JavaScript",
    color: "#F7DF1E",
  },
];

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

        {/* Real contribution chart, rendered from public GitHub data */}
        <motion.div
          className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-mono text-[#A1A1AA] uppercase tracking-widest mb-4">
            Contributions in the last year
          </p>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="block overflow-x-auto">
            {/* eslint-disable-next-line @next/next/no-img-element -- external SVG chart */}
            <img
              src={`https://ghchart.rshah.org/3B82F6/${GITHUB_USERNAME}`}
              alt={`GitHub contribution chart for ${GITHUB_USERNAME}`}
              loading="lazy"
              className="min-w-[680px] w-full opacity-90 [filter:invert(1)_hue-rotate(180deg)_brightness(0.9)]"
            />
          </a>
        </motion.div>

        <div>
          {/* Repository cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
