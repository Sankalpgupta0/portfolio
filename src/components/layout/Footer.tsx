"use client";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { GITHUB_URL, EMAIL, LINKEDIN_URL, NAV_LINKS, RESUME_PATH } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#111111] py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#111111] border border-[#222222] flex items-center justify-center">
                <span className="text-sm font-bold text-[#3B82F6] font-mono">SG</span>
              </div>
              <span className="font-semibold text-white">Sankalp Gupta</span>
            </div>
            <p className="text-sm text-[#A1A1AA] max-w-sm leading-relaxed">
              Software Engineer &bull; Backend Engineer &bull; Startup Builder.
              Building scalable products and backend systems.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#111111] border border-[#222222] flex items-center justify-center text-[#A1A1AA] hover:text-white hover:border-[#333333] transition-colors"
                aria-label="GitHub"
              >
                <GithubIcon size={14} />
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#111111] border border-[#222222] flex items-center justify-center text-[#A1A1AA] hover:text-white hover:border-[#333333] transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={14} />
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="w-8 h-8 rounded-lg bg-[#111111] border border-[#222222] flex items-center justify-center text-[#A1A1AA] hover:text-white hover:border-[#333333] transition-colors"
                aria-label="Email"
              >
                <Mail size={14} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-mono text-[#A1A1AA] uppercase tracking-widest mb-4">
              Navigation
            </p>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-sm text-[#A1A1AA] hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-mono text-[#A1A1AA] uppercase tracking-widest mb-4">
              Contact
            </p>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="text-sm text-[#A1A1AA] hover:text-white transition-colors break-all"
                >
                  {EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#A1A1AA] hover:text-white transition-colors"
                >
                  github.com/Sankalpgupta0
                </a>
              </li>
              <li>
                <a
                  href={RESUME_PATH}
                  download="Sankalp_Gupta_Resume.pdf"
                  className="text-sm text-[#3B82F6] hover:text-[#60A5FA] transition-colors"
                >
                  Download Resume →
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[#111111] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#555555]">
            &copy; {year} Sankalp Gupta. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-xs text-[#555555]">
            <span>Built with</span>
            <span className="text-[#3B82F6] font-mono mx-1">Next.js</span>
            <span>&</span>
            <span className="text-[#3B82F6] font-mono mx-1">Framer Motion</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
