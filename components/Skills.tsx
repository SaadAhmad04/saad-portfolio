"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Server, Smartphone, Database, GitBranch, Brain } from "lucide-react";

const skillCategories = [
  {
    label: "Backend",
    Icon: Server,
    colorCls: "border-sky-400/30 dark:border-sky-400/20",
    iconBg: "bg-sky-100 dark:bg-sky-900/30",
    iconColor: "text-sky-600 dark:text-sky-400",
    tagCls: "bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-900 dark:text-slate-100",
    skills: ["Java", "Spring Boot", "Node.js", "REST APIs", "Microservices", "Distributed Systems"],
  },
  {
    label: "Cross-Platform",
    Icon: Smartphone,
    colorCls: "border-blue-400/30 dark:border-blue-400/20",
    iconBg: "bg-blue-100 dark:bg-blue-900/30",
    iconColor: "text-blue-600 dark:text-blue-400",
    tagCls: "bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-900 dark:text-slate-100",
    skills: ["Flutter", "Android", "Web"],
  },
  {
    label: "Data & Cloud",
    Icon: Database,
    colorCls: "border-violet-400/30 dark:border-violet-400/20",
    iconBg: "bg-violet-100 dark:bg-violet-900/30",
    iconColor: "text-violet-600 dark:text-violet-400",
    tagCls: "bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-900 dark:text-slate-100",
    skills: ["PostgreSQL", "MySQL", "Firebase", "Supabase", "Azure"],
  },
  {
    label: "DevOps",
    Icon: GitBranch,
    colorCls: "border-emerald-400/30 dark:border-emerald-400/20",
    iconBg: "bg-emerald-100 dark:bg-emerald-900/30",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    tagCls: "bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-900 dark:text-slate-100",
    skills: ["Git", "Jenkins", "Docker", "SonarQube", "CI/CD", "Jira"],
  },
  {
    label: "AI & GenAI",
    Icon: Brain,
    colorCls: "border-pink-400/30 dark:border-pink-400/20",
    iconBg: "bg-pink-100 dark:bg-pink-900/30",
    iconColor: "text-pink-600 dark:text-pink-400",
    tagCls: "bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-900 dark:text-slate-100",
    skills: ["LLM Integration", "Claude API", "FastAPI", "Agentic AI", "MCP"],
  },
];

interface Props { standalone?: boolean; }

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
        <div className="text-xs font-semibold text-[var(--accent-text)] uppercase tracking-widest mb-3">Skills</div>
        <h2 className="section-title text-[var(--text-1)] mb-3">Tools of the Trade</h2>
        <p className="text-[var(--text-2)] text-sm">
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
            className={`rounded-2xl border ${cat.colorCls} bg-[var(--bg-card)] p-5 hover:shadow-md transition-all duration-200 shadow-sm`}
          >
            <div className="flex items-center gap-2.5 mb-3">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${cat.iconBg}`}>
                <cat.Icon size={16} className={cat.iconColor} />
              </div>
              <h3 className="font-semibold text-[var(--text-1)] text-sm">{cat.label}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill, si) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: i * 0.08 + si * 0.04 }}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium border ${cat.tagCls}`}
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

  if (!standalone) return <div id="skills" ref={ref}>{content}</div>;
  return (
    <section id="skills" ref={ref} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">{content}</div>
    </section>
  );
}
