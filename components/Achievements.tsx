"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Trophy, Medal, Scroll, BadgeCheck } from "lucide-react";

const scholarships = [
  {
    name: "Saifee Trust Scholarship",
    org: "Saifee Trust Foundation",
    year: "2026",
    desc: "Need-based and merit scholarship supporting higher education in technology.",
    Icon: Scroll,
  },
  {
    name: "STEM Scholarship",
    org: "T&Z Syed Foundation, USA",
    year: "2025",
    desc: "Awarded to exceptional STEM students demonstrating academic excellence and leadership potential.",
    Icon: Trophy,
  },
  {
    name: "Medha Samman Merit Certificate",
    org: "National Post Graduate College, Lucknow",
    year: "2023 & 2024",
    desc: "Awarded for securing highest marks in BCA — topped 3rd and 4th semesters individually, and ranked 1st in overall graduation.",
    Icon: Medal,
  },
];

const certifications = [
  {
    name: "Claude Certified Architect – Foundations",
    issuer: "Anthropic",
    note: "AI Fluency · Intro to Agent Skills · Claude Code in Action · Claude 101",
  },
  { name: "EPAM ON Campus Sadhaka", issuer: "EPAM Systems", note: "" },
  { name: "TCS Young Engineers Program", issuer: "Tata Consultancy Services", note: "" },
  { name: "AICTE-IBM Data Analytics", issuer: "AICTE × IBM", note: "" },
];

interface Props { standalone?: boolean; }

export default function Achievements({ standalone = true }: Props) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const content = (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <div className="text-xs font-semibold text-[var(--accent-text)] uppercase tracking-widest mb-3">Achievements</div>
        <h2 className="section-title text-[var(--text-1)]">Scholarships &amp; Certifications</h2>
      </motion.div>

      {/* Scholarships */}
      <div className="mb-8">
        <h3 className="text-xs font-semibold text-[var(--text-2)] uppercase tracking-widest mb-4">Scholarships</h3>
        <div className="space-y-3">
          {scholarships.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, x: -15 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 hover:border-amber-400/40 hover:shadow-sm transition-all duration-200 shadow-sm"
            >
              <div className="w-9 h-9 rounded-lg bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center flex-shrink-0">
                <s.Icon size={18} className="text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-semibold text-[var(--text-1)] text-sm">{s.name}</span>
                  <span className="text-xs text-[var(--text-3)]">{s.year}</span>
                </div>
                <div className="text-xs text-[var(--accent-text)] mb-1">{s.org}</div>
                <p className="text-xs text-[var(--text-2)] leading-relaxed">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certifications */}
      <div>
        <h3 className="text-xs font-semibold text-[var(--text-2)] uppercase tracking-widest mb-4">Certifications</h3>
        <div className="space-y-2.5">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, x: -15 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.09 }}
              className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-4 py-3 hover:border-[var(--accent)]/30 hover:shadow-sm transition-all duration-200 shadow-sm"
            >
              <div className="w-8 h-8 rounded-lg bg-[var(--accent-soft)] flex items-center justify-center flex-shrink-0 mt-0.5">
                <BadgeCheck size={16} className="text-[var(--accent)]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm text-[var(--text-1)]">{cert.name}</div>
                <div className="text-xs text-[var(--text-2)]">{cert.issuer}</div>
                {cert.note && <div className="text-[10px] text-[var(--text-3)] mt-0.5">{cert.note}</div>}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );

  if (!standalone) return <div id="achievements" ref={ref}>{content}</div>;
  return (
    <section id="achievements" ref={ref} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">{content}</div>
    </section>
  );
}
