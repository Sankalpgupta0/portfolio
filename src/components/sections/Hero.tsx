"use client";
import { motion } from "framer-motion";
import { ArrowDown, Download, Mail, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import { Badge } from "@/components/ui/badge";
import { GITHUB_URL, EMAIL, RESUME_PATH } from "@/lib/constants";
import { TechOrbit } from "@/components/effects/TechOrbit";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" as const },
  }),
};

export function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden grid-pattern">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#3B82F6]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[#8B5CF6]/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div className="space-y-8">
            {/* Status badge */}
            <motion.div
              variants={fadeUp}
              custom={0}
              initial="hidden"
              animate="show"
              className="flex flex-wrap gap-2"
            >
              <Badge variant="green">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                Open to SDE roles
              </Badge>
              <Badge variant="blue">Full-Stack Engineer</Badge>
              <Badge variant="purple">Node.js · TypeScript · React</Badge>
            </motion.div>

            {/* Headline */}
            <div className="space-y-4">
              <motion.h1
                variants={fadeUp}
                custom={1}
                initial="hidden"
                animate="show"
                className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]"
              >
                Building{" "}
                <span className="accent-gradient-text">scalable</span>
                <br />
                products &amp;{" "}
                <span className="gradient-text">backend</span>
                <br />
                systems.
              </motion.h1>

              <motion.p
                variants={fadeUp}
                custom={2}
                initial="hidden"
                animate="show"
                className="text-lg text-[#A1A1AA] max-w-xl leading-relaxed"
              >
                Full-stack software engineer with ~1.5 years of production experience building
                REST APIs, databases and web apps with Node.js, TypeScript, Express/NestJS and
                React. Previously at Nagarro and Koshpal.
              </motion.p>
            </div>

            {/* Badges */}
            <motion.div
              variants={fadeUp}
              custom={3}
              initial="hidden"
              animate="show"
              className="flex flex-wrap gap-2"
            >
              <Badge variant="default">B.Tech, LNMIIT</Badge>
              <Badge variant="default">Ex-Nagarro</Badge>
              <Badge variant="default">80+ production APIs</Badge>
            </motion.div>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              custom={4}
              initial="hidden"
              animate="show"
              className="flex flex-wrap gap-3"
            >
              <motion.button
                onClick={() => scrollTo("#projects")}
                className="px-6 py-3 bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded-xl text-sm font-semibold transition-colors shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 flex items-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                View Projects
                <ExternalLink size={14} />
              </motion.button>

              <motion.a
                href={RESUME_PATH}
                download="Sankalp_Gupta_Resume.pdf"
                className="px-6 py-3 bg-[#111111] hover:bg-[#1a1a1a] text-white rounded-xl text-sm font-semibold border border-[#222222] hover:border-[#333333] transition-colors flex items-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Download size={14} />
                Download Resume
              </motion.a>

              <motion.button
                onClick={() => scrollTo("#contact")}
                className="px-6 py-3 text-[#A1A1AA] hover:text-white rounded-xl text-sm font-semibold border border-[#222222] hover:border-[#333333] transition-colors flex items-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Mail size={14} />
                Hire Me
              </motion.button>
            </motion.div>

            {/* Social links */}
            <motion.div
              variants={fadeUp}
              custom={5}
              initial="hidden"
              animate="show"
              className="flex items-center gap-4 pt-2"
            >
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-[#A1A1AA] hover:text-white transition-colors group"
              >
                <GithubIcon
                  size={16}
                  className="group-hover:text-[#3B82F6] transition-colors"
                />
                <span className="font-mono text-xs">Sankalpgupta0</span>
              </a>
              <span className="w-px h-4 bg-[#222222]" />
              <a
                href={`mailto:${EMAIL}`}
                className="text-xs text-[#A1A1AA] hover:text-white transition-colors font-mono"
              >
                {EMAIL}
              </a>
            </motion.div>
          </div>

          {/* Right side — tech orbit visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="hidden lg:flex items-center justify-center"
          >
            <TechOrbit />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={16} className="text-[#A1A1AA]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
