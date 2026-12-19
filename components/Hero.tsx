"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Server, Brain, Search } from "lucide-react";

const ease = [0.22, 0.03, 0.26, 1] as const;

function fadeUp(delay: number) {
  return {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease, delay },
  };
}

function fadeIn(delay: number) {
  return {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.6, ease, delay },
  };
}

const highlights = [
  { Icon: Server, title: "Backend & Distributed Systems", subtitle: "Java, Spring Boot, Python, Microservices" },
  { Icon: Search, title: "Production AI Search",          subtitle: "Azure AI, RAG Systems, Intelligent Retrieval" },
  { Icon: Brain,  title: "AI-Native Engineering",         subtitle: "Multi-Agent SDLC, MCP, LLM Orchestration" },
];

export default function Hero() {
  return (
    <section id="about" className="relative overflow-hidden min-h-screen flex items-center">
      {/* Background grid — lighter in light mode */}
      <div
        className="absolute inset-0 opacity-[0.04] dark:opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(2,132,199,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(2,132,199,0.6) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-sky-400/5 dark:bg-sky-400/5 blur-[130px] pointer-events-none" />

      <div className="relative w-full max-w-7xl mx-auto px-6 lg:px-8 py-24">
        <div className="flex flex-col lg:flex-row lg:items-center lg:gap-20 gap-12">

          {/* ── LEFT ── */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left lg:w-[38%] shrink-0">
            <motion.div {...fadeUp(0.05)} className="mb-7">
              <div className="relative inline-block">
                <Image
                  src="/assets/common/profile.jpg"
                  alt="Saad Ahmad"
                  width={160}
                  height={160}
                  className="rounded-full object-cover ring-2 ring-[var(--accent)]/30 ring-offset-4 ring-offset-[var(--bg)]"
                  priority
                />
                <span className="absolute bottom-2 right-2 w-4 h-4 rounded-full bg-emerald-400 border-2 border-[var(--bg)]" />
              </div>
            </motion.div>

            <motion.h1 {...fadeUp(0.15)} className="text-5xl font-bold tracking-tight text-[var(--text-1)] mb-3">
              Saad Ahmad
            </motion.h1>

            <motion.div {...fadeUp(0.22)} className="text-xl font-semibold text-[var(--accent)] mb-5 leading-snug">
              Software Engineer — AI-Native Development
            </motion.div>

            <motion.div
              {...fadeIn(0.28)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-2)] mb-9"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
              Currently at EPAM Systems · Pune, India
            </motion.div>

            <motion.div {...fadeUp(0.35)} className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm bg-[var(--accent)] text-white shadow-lg hover:opacity-90 hover:scale-105 transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" />
                </svg>
                Resume
              </a>
              <a
                href="https://github.com/SaadAhmad04"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm border border-[var(--border)] text-[var(--text-2)] hover:border-[var(--accent)] hover:text-[var(--accent)] hover:bg-[var(--accent-soft)] transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/saad-ahmad-9a316621b/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm border border-[var(--border)] text-[var(--text-2)] hover:border-[var(--accent)] hover:text-[var(--accent)] hover:bg-[var(--accent-soft)] transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
            </motion.div>
          </div>

          {/* ── RIGHT ── */}
          <div className="flex-1 flex flex-col gap-6">
            <motion.p {...fadeUp(0.2)} className="text-lg text-[var(--text-2)] leading-relaxed">
              Software Engineer specializing in AI-integrated backend systems and distributed architectures
              at EPAM Systems. Currently building production search services for UBS using Python, FastAPI,
              and Azure AI, delivering intelligent search results and AI-generated answers. Previously
              developed distributed in-memory caching systems with Java and Spring Boot, multi-agent SDLC
              frameworks, and production CRM platforms with real-time integrations.
            </motion.p>

            <motion.div {...fadeUp(0.32)} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {highlights.map(({ Icon, title, subtitle }) => (
                <div
                  key={title}
                  className="rounded-xl bg-[var(--bg-card)] border border-[var(--border)] p-5 hover:border-[var(--accent)]/40 hover:shadow-md transition-all duration-200 shadow-sm text-center"
                >
                  <div className="mb-4 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[var(--accent-soft)]">
                    <Icon size={22} className="text-[var(--accent)]" />
                  </div>
                  <div className="text-base font-semibold text-[var(--text-1)] mb-2 leading-snug">{title}</div>
                  <div className="text-sm text-[var(--text-2)] leading-relaxed">{subtitle}</div>
                </div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
