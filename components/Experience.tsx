"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    company: "EPAM Systems",
    role: "Jr. Software Engineer",
    period: "Jan 2026 – Present",
    location: "Hyderabad, India",
    color: "from-cyan-500/20 to-cyan-500/5 border-cyan-500/30",
    dot: "bg-cyan-400",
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
    color: "from-blue-500/20 to-blue-500/5 border-blue-500/30",
    dot: "bg-blue-400",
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
    color: "from-violet-500/20 to-violet-500/5 border-violet-500/30",
    dot: "bg-violet-400",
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
          <div className="text-xs font-semibold text-cyan-500 uppercase tracking-widest mb-3">
            Experience
          </div>
          <h2 className="section-title text-white">Where I&apos;ve Worked</h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/30 via-blue-500/20 to-transparent hidden sm:block" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="relative sm:pl-16"
              >
                <div
                  className={`absolute left-3 top-6 w-4 h-4 rounded-full border-2 border-[#0a0a0f] ${exp.dot} hidden sm:block ring-4 ring-[#0a0a0f]`}
                />

                <div className={`rounded-2xl border bg-gradient-to-br ${exp.color} p-6`}>
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold text-white">{exp.company}</h3>
                        {exp.current && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                            Current
                          </span>
                        )}
                      </div>
                      <div className="text-base font-medium text-slate-300">{exp.role}</div>
                    </div>
                    <div className="text-right text-sm text-slate-500">
                      <div className="font-medium text-slate-400">{exp.period}</div>
                      <div>{exp.location}</div>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-5">
                    {exp.points.map((p, pi) => (
                      <li key={pi} className="flex gap-3 text-sm text-slate-400">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-500 flex-shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-black/20 border border-white/10 text-slate-400"
                      >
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
