"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Server, Smartphone, Database, GitBranch, Brain } from "lucide-react";

const skillCategories = [
  {
    label: "Backend & Distributed Systems",
    Icon: Server,
    iconCls: "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30",
    tagCls: "border-blue-400 text-blue-600 dark:text-blue-400",
    skills: ["Java", "Python", "Dart", "Spring Boot", "FastAPI", "Node.js", "REST APIs", "Microservices", "Distributed Systems"],
  },
  {
    label: "AI & LLM Integration",
    Icon: Brain,
    iconCls: "text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-900/30",
    tagCls: "border-cyan-400 text-cyan-600 dark:text-cyan-400",
    skills: ["Agentic AI", "MCP", "Prompt Engineering", "Azure AI Search", "Azure OpenAI", "RAG Systems"],
  },
  {
    label: "Mobile & Cross-Platform",
    Icon: Smartphone,
    iconCls: "text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/30",
    tagCls: "border-purple-400 text-purple-600 dark:text-purple-400",
    skills: ["Flutter", "Firebase", "Supabase", "Android"],
  },
  {
    label: "Cloud & Infrastructure",
    Icon: Database,
    iconCls: "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30",
    tagCls: "border-emerald-400 text-emerald-600 dark:text-emerald-400",
    skills: ["Azure", "Azure Managed Redis", "Docker", "Ansible"],
  },
  {
    label: "Databases & Storage",
    Icon: Database,
    iconCls: "text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/30",
    tagCls: "border-slate-400 text-slate-600 dark:text-slate-400",
    skills: ["PostgreSQL", "Storage Queues"],
  },
  {
    label: "DevOps & Tools",
    Icon: GitBranch,
    iconCls: "text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/30",
    tagCls: "border-orange-400 text-orange-600 dark:text-orange-400",
    skills: ["Git", "GitLab", "Jenkins", "CI/CD", "SonarQube", "Grafana", "Loki", "pytest", "Jira"],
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
            className="rounded-2xl border border-gray-200 dark:border-[var(--border)] bg-white dark:bg-[var(--bg-card)] p-5 shadow-sm hover:shadow-md transition-all duration-200"
          >
            <div className="flex items-center gap-2.5 mb-3">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${cat.iconCls}`}>
                <cat.Icon size={16} />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-[var(--text-1)] text-sm">{cat.label}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill, si) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: i * 0.08 + si * 0.04 }}
                  className={`px-3 py-1 rounded-full text-xs font-medium border bg-transparent ${cat.tagCls}`}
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
