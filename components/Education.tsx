"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, BookOpen } from "lucide-react";

const education = [
  {
    degree: "Master of Computer Applications",
    institution: "Aligarh Muslim University (AMU)",
    location: "Aligarh, India",
    period: "2024 - 2026",
    grade: "CGPA 9.0 / 10",
    Icon: GraduationCap,
    colorCls: "border-sky-400/30",
    iconBg: "bg-sky-100 dark:bg-sky-900/30",
    iconColor: "text-sky-600 dark:text-sky-400",
    coursework: ["AI & Machine Learning", "Database Management", "Software Engineering", "Cybersecurity", "Theory of Computation", "Network Programming"],
  },
  {
    degree: "Bachelor of Computer Applications",
    institution: "National PG College",
    location: "Lucknow, India",
    period: "2021 - 2024",
    grade: "CGPA 7.9 / 10",
    Icon: BookOpen,
    colorCls: "border-blue-400/30",
    iconBg: "bg-blue-100 dark:bg-blue-900/30",
    iconColor: "text-blue-600 dark:text-blue-400",
    coursework: ["Data Structures", "Object-Oriented Programming", "Web Technologies", "Database Systems", "Computer Networks", "Operating Systems"],
  },
];

interface Props { standalone?: boolean; }

export default function Education({ standalone = true }: Props) {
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
        <div className="text-xs font-semibold text-[var(--accent-text)] uppercase tracking-widest mb-3">Education</div>
        <h2 className="section-title text-[var(--text-1)]">Academic Background</h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-5">
        {education.map((edu, i) => (
          <motion.div
            key={edu.degree}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.12 }}
            className={`rounded-2xl border ${edu.colorCls} bg-[var(--bg-card)] p-5 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col`}
          >
            <div className="flex flex-wrap items-start gap-3 mb-4">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${edu.iconBg}`}>
                <edu.Icon size={20} className={edu.iconColor} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-[var(--text-1)] text-sm leading-tight mb-0.5">{edu.degree}</h3>
                <div className="text-xs font-medium text-[var(--text-2)] mb-0.5">{edu.institution}</div>
                <div className="text-xs text-[var(--text-3)]">{edu.location}</div>
              </div>
              <div className="text-right flex-shrink-0">
                <div className="text-sm font-bold text-[var(--accent-text)]">{edu.grade}</div>
                <div className="text-xs text-[var(--text-3)]">{edu.period}</div>
              </div>
            </div>

            <div>
              <div className="text-[10px] font-semibold text-[var(--text-3)] uppercase tracking-widest mb-2">Key Coursework</div>
              <div className="flex flex-wrap gap-1.5">
                {edu.coursework.map((course) => (
                  <span
                    key={course}
                    className="px-2 py-1 rounded-md text-[11px] font-medium bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--text-2)]"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );

  if (!standalone) return <div id="education" ref={ref}>{content}</div>;
  return (
    <section id="education" ref={ref} className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">{content}</div>
    </section>
  );
}
