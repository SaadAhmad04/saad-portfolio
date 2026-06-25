"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const scholarships = [
   {
    name: "Saifee Trust Scholarship",
    org: "Saifee Trust Foundation",
    year: "2026",
    desc: "Need-based and merit scholarship supporting higher education in technology.",
    icon: "📜",
  },
  {
    name: "STEM Scholarship",
    org: "T&Z Syed Foundation, USA",
    year: "2025",
    desc: "Awarded to exceptional STEM students demonstrating academic excellence and leadership potential.",
    icon: "🏆",
  },
  {
    name: "Medha Samman Merit Certificate",
    org: "National Post Graduate College, Lucknow",
    year: "2023 & 2024",
    desc: "Awarded for securing highest marks in BCA — topped 3rd and 4th semesters individually, and ranked 1st in overall graduation.",
    icon: "🎖️",
  },
];

const certifications = [
  {
    name: "Claude Certified Architect – Foundations",
    issuer: "Anthropic",
    icon: "🤖",
    note: "AI Fluency · Intro to Agent Skills · Claude Code in Action · Claude 101",
  },
  { name: "EPAM ON Campus Sadhaka", issuer: "EPAM Systems", icon: "⚡", note: "" },
  { name: "TCS Young Engineers Program", issuer: "Tata Consultancy Services", icon: "🏢", note: "" },
  { name: "AICTE-IBM Data Analytics", issuer: "AICTE × IBM", icon: "📊", note: "" },
];

interface Props {
  standalone?: boolean;
}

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
        <div className="text-xs font-semibold text-cyan-500 uppercase tracking-widest mb-3">
          Achievements
        </div>
        <h2 className="section-title text-white">Scholarships &amp; Certifications</h2>
      </motion.div>

      {/* Scholarships */}
      <div className="mb-8">
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">
          Scholarships
        </h3>
        <div className="space-y-3">
          {scholarships.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, x: -15 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex gap-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 hover:border-amber-500/20 hover:bg-amber-500/[0.02] transition-all duration-200"
            >
              <span className="text-xl flex-shrink-0">{s.icon}</span>
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-semibold text-white text-sm">{s.name}</span>
                  <span className="text-xs text-slate-600">{s.year}</span>
                </div>
                <div className="text-xs text-cyan-400/80 mb-1">{s.org}</div>
                <p className="text-xs text-slate-500 leading-relaxed">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certifications */}
      <div>
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">
          Certifications
        </h3>
        <div className="space-y-2.5">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, x: -15 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.09 }}
              className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 hover:border-cyan-500/20 hover:bg-cyan-500/[0.02] transition-all duration-200"
            >
              <span className="text-lg mt-0.5">{cert.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm text-white">{cert.name}</div>
                <div className="text-xs text-slate-500">{cert.issuer}</div>
                {cert.note && (
                  <div className="text-[10px] text-slate-600 mt-0.5">{cert.note}</div>
                )}
              </div>
              <svg
                className="w-3.5 h-3.5 text-slate-700 flex-shrink-0 mt-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );

  if (!standalone) {
    return (
      <div id="achievements" ref={ref}>
        {content}
      </div>
    );
  }

  return (
    <section id="achievements" ref={ref} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {content}
      </div>
    </section>
  );
}
