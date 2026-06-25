"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    label: "Backend",
    icon: "⚡",
    borderColor: "border-cyan-500/20",
    tagColor: "bg-cyan-500/10 border-cyan-500/20 text-cyan-300",
    skills: ["Java", "Spring Boot", "Node.js", "REST APIs", "Microservices", "Distributed Systems"],
  },
  {
    label: "Cross-Platform",
    icon: "📱",
    borderColor: "border-blue-500/20",
    tagColor: "bg-blue-500/10 border-blue-500/20 text-blue-300",
    skills: ["Flutter", "Android", "Web"],
  },
  {
    label: "Data & Cloud",
    icon: "☁️",
    borderColor: "border-violet-500/20",
    tagColor: "bg-violet-500/10 border-violet-500/20 text-violet-300",
    skills: ["PostgreSQL", "MySQL", "Firebase", "Supabase", "Azure"],
  },
  {
    label: "DevOps",
    icon: "🔧",
    borderColor: "border-emerald-500/20",
    tagColor: "bg-emerald-500/10 border-emerald-500/20 text-emerald-300",
    skills: ["Git", "Jenkins", "Docker", "SonarQube", "CI/CD", "Jira"],
  },
  {
    label: "AI & GenAI",
    icon: "🤖",
    borderColor: "border-pink-500/20",
    tagColor: "bg-pink-500/10 border-pink-500/20 text-pink-300",
    skills: ["LLM Integration", "Claude API", "FastAPI", "Agentic AI", "MCP"],
  },
];

interface Props {
  standalone?: boolean;
}

export default function Skills({ standalone = true }: Props) {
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
          Skills
        </div>
        <h2 className="section-title text-white mb-3">Tools of the Trade</h2>
        <p className="text-slate-400 text-sm">
          Technologies I work with regularly — no progress bars, just honest categories.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {skillCategories.map((cat, i) => (
          <motion.div
            key={cat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className={`rounded-2xl border ${cat.borderColor} bg-white/[0.02] p-5 hover:bg-white/[0.04] transition-colors duration-200`}
          >
            <div className="flex items-center gap-2.5 mb-3">
              <span className="text-xl">{cat.icon}</span>
              <h3 className="font-semibold text-white text-sm">{cat.label}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill, si) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: i * 0.08 + si * 0.04 }}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium border ${cat.tagColor}`}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );

  if (!standalone) {
    return (
      <div id="skills" ref={ref}>
        {content}
      </div>
    );
  }

  return (
    <section id="skills" ref={ref} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {content}
      </div>
    </section>
  );
}
