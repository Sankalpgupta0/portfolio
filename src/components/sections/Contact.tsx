"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, CheckCircle2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { GITHUB_URL, EMAIL, LINKEDIN_URL, RESUME_PATH } from "@/lib/constants";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError("Please fill in all fields.");
      return;
    }
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      let data: { success?: boolean; error?: string } = {};
      try {
        data = await res.json();
      } catch {
        throw new Error("Server returned an unexpected response. Please email directly.");
      }

      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const links = [
    {
      label: "Email",
      value: EMAIL,
      href: `mailto:${EMAIL}`,
      icon: Mail,
      color: "#3B82F6",
    },
    {
      label: "GitHub",
      value: "@Sankalpgupta0",
      href: GITHUB_URL,
      icon: GithubIcon,
      color: "#E4E4E7",
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/sankalpgupta",
      href: LINKEDIN_URL,
      icon: LinkedinIcon,
      color: "#0A66C2",
    },
  ];

  return (
    <section id="contact" className="section-padding">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="text-[#3B82F6] text-sm font-mono">08.</span>
          </div>
          <h2 className="text-4xl font-bold text-white mb-3">
            Let&apos;s Build Something{" "}
            <span className="accent-gradient-text">Great Together</span>
          </h2>
          <p className="text-[#A1A1AA] max-w-xl mx-auto">
            Open to full-time software engineering roles (SDE / full-stack / backend). Recruiters and hiring managers, feel free to reach out.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start max-w-5xl mx-auto">
          {/* Left — links */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-3">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-[#111111] border border-[#1a1a1a] rounded-xl hover:border-[#222222] transition-all group"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: `${link.color}15`,
                      border: `1px solid ${link.color}25`,
                    }}
                  >
                    <link.icon size={16} style={{ color: link.color }} />
                  </div>
                  <div>
                    <p className="text-xs text-[#A1A1AA] font-mono uppercase tracking-wide">
                      {link.label}
                    </p>
                    <p className="text-sm text-white group-hover:text-[#3B82F6] transition-colors">
                      {link.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Resume download */}
            <a
              href={RESUME_PATH}
              download="Sankalp_Gupta_Resume.pdf"
              className="flex items-center justify-center gap-2 w-full py-3 text-sm font-semibold bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded-xl transition-colors"
            >
              Download Resume
            </a>

            <p className="text-xs text-[#A1A1AA] text-center">
              Usually responds within 24 hours.
            </p>
          </motion.div>

          {/* Right — contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-6">
              {sent ? (
                <motion.div
                  className="flex flex-col items-center justify-center py-12 gap-4 text-center"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <CheckCircle2 size={40} className="text-[#10B981]" />
                  <div>
                    <p className="text-white font-semibold">Message sent!</p>
                    <p className="text-sm text-[#A1A1AA] mt-1">
                      I&apos;ll get back to you soon.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {[
                    { id: "name", label: "Name", type: "text", placeholder: "Your name" },
                    { id: "email", label: "Email", type: "email", placeholder: "your@email.com" },
                  ].map((field) => (
                    <div key={field.id}>
                      <label
                        htmlFor={field.id}
                        className="block text-xs font-medium text-[#A1A1AA] mb-1.5 uppercase tracking-wide"
                      >
                        {field.label}
                      </label>
                      <input
                        id={field.id}
                        type={field.type}
                        placeholder={field.placeholder}
                        value={form[field.id as keyof typeof form]}
                        onChange={(e) =>
                          setForm({ ...form, [field.id]: e.target.value })
                        }
                        className="w-full bg-[#0A0A0A] border border-[#222222] rounded-xl px-4 py-3 text-sm text-white placeholder-[#555555] focus:outline-none focus:border-[#3B82F6] transition-colors"
                      />
                    </div>
                  ))}

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-medium text-[#A1A1AA] mb-1.5 uppercase tracking-wide"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      placeholder="Tell me about your project or opportunity..."
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full bg-[#0A0A0A] border border-[#222222] rounded-xl px-4 py-3 text-sm text-white placeholder-[#555555] focus:outline-none focus:border-[#3B82F6] transition-colors resize-none"
                    />
                  </div>

                  {error && (
                    <p className="text-xs text-red-400">{error}</p>
                  )}

                  <motion.button
                    type="submit"
                    disabled={sending}
                    className="w-full py-3 bg-[#3B82F6] hover:bg-[#2563EB] disabled:opacity-60 text-white rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    {sending ? (
                      <>
                        <motion.div
                          className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send size={14} />
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
