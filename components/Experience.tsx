"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    company: "EPAM Systems",
    role: "Jr. Software Engineer",
    period: "Jan 2026 – Present",
    location: "Hyderabad, India",
    cardCls: "border-sky-400/30 dark:border-sky-400/20",
    dotCls: "bg-sky-500",
    lineCls: "from-sky-500/40",
    current: true,
    points: [
      "Working on multi-agent AI framework to automate SDLC phases using specialized Claude-powered agents",
      "Building and maintaining a distributed in-memory caching system with consistent hashing and quorum replication",
      "Implementing MCP server integrations for Jenkins, Jira, SonarQube, and Confluence",
      "Contributing to CI/CD pipeline design and maintenance using Jenkins on Azure infrastructure",
      "Collaborating in Agile ceremonies — sprint planning, standups, retrospectives, and demo sessions",
    ],
    skills: ["Java", "Spring Boot", "Multi-Agent AI", "Jenkins", "Azure", "MCP"],
  },
  {
    company: "Urbanfeat Technologies",
    role: "Software Developer",
    period: "Mar 2024 – Dec 2025",
    location: "Lucknow, India",
    cardCls: "border-blue-400/30 dark:border-blue-400/20",
    dotCls: "bg-blue-500",
    lineCls: "from-blue-500/30",
    current: false,
    points: [
      "Developed CRM platform features — lead management, pipeline tracking, and team collaboration modules",
      "Built RESTful APIs with Node.js and Express serving multiple client applications",
      "Designed and optimized PostgreSQL schemas for relational data models under production load",
      "Integrated WhatsApp Business API for automated customer communication workflows",
      "Led end-to-end feature delivery from requirements to deployment across two product verticals",
    ],
    skills: ["Node.js", "PostgreSQL", "REST APIs", "WhatsApp API", "Flutter", "CRM"],
  },
  {
    company: "Softflew Technologies",
    role: "Flutter Intern",
    period: "Dec 2023 – Feb 2024",
    location: "Lucknow, India",
    cardCls: "border-violet-400/30 dark:border-violet-400/20",
    dotCls: "bg-violet-500",
    lineCls: "from-violet-500/20",
    current: false,
    points: [
      "Developed Flutter UI modules for an existing mobile application",
      "Integrated Firebase Authentication, Firestore, and Cloud Storage for real-time data features",
      "Collaborated with senior developers on code reviews and bug triage",
    ],
    skills: ["Flutter", "Firebase", "Android", "Dart"],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" ref={ref} className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <div className="text-xs font-semibold text-[var(--accent-text)] uppercase tracking-widest mb-3">Experience</div>
          <h2 className="section-title text-[var(--text-1)]">Where I&apos;ve Worked</h2>
        </motion.div>

        <div className="relative">
          <div className={`absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-sky-500/40 via-blue-500/20 to-transparent hidden sm:block`} />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="relative sm:pl-16"
              >
                <div className={`absolute left-3 top-6 w-4 h-4 rounded-full border-2 border-[var(--bg)] ${exp.dotCls} hidden sm:block ring-4 ring-[var(--bg)]`} />

                <div className={`rounded-2xl border ${exp.cardCls} bg-[var(--bg-card)] p-6 shadow-sm hover:shadow-md transition-shadow duration-200`}>
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold text-[var(--text-1)]">{exp.company}</h3>
                        {exp.current && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[var(--accent-soft)] text-[var(--accent-text)] border border-[var(--accent)]/30">
                            Current
                          </span>
                        )}
                      </div>
                      <div className="text-base font-medium text-[var(--text-2)]">{exp.role}</div>
                    </div>
                    <div className="text-right text-sm text-[var(--text-3)]">
                      <div className="font-medium text-[var(--text-2)]">{exp.period}</div>
                      <div>{exp.location}</div>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-5">
                    {exp.points.map((p, pi) => (
                      <li key={pi} className="flex gap-3 text-sm text-[var(--text-2)]">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--border-soft)] flex-shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((s) => (
                      <span key={s} className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-slate-100">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
