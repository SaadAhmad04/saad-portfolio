"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Aligarh Muslim University (AMU)",
    location: "Aligarh, India",
    period: "2024 – 2026",
    grade: "CGPA 9.0 / 10",
    highlight: false,
    icon: "🎓",
    color: "from-cyan-500/15 to-transparent border-cyan-500/20",
    coursework: [
      "AI & Machine Learning",
      "Database Management",
      "Software Engineering",
      "Cybersecurity",
      "Theory of Computation",
      "Network Programming"
    ],
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "National PG College",
    location: "Lucknow, India",
    period: "2021 – 2024",
    grade: "CGPA 7.9 / 10",
    highlight: false,
    icon: "📚",
    color: "from-blue-500/10 to-transparent border-blue-500/15",
    coursework: [
      "Data Structures",
      "Object-Oriented Programming",
      "Web Technologies",
      "Database Systems",
      "Computer Networks",
      "Operating Systems",
    ],
  },
];

interface Props {
  standalone?: boolean;
}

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
        <div className="text-xs font-semibold text-cyan-500 uppercase tracking-widest mb-3">
          Education
        </div>
        <h2 className="section-title text-white">Academic Background</h2>
      </motion.div>

      <div className="space-y-5">
        {education.map((edu, i) => (
          <motion.div
            key={edu.degree}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.12 }}
            className={`rounded-2xl border bg-gradient-to-br ${edu.color} p-5`}
          >
            <div className="flex flex-wrap items-start gap-3 mb-4">
              <span className="text-2xl">{edu.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="font-bold text-white text-sm leading-snug">{edu.degree}</h3>
                  {edu.highlight && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                      Ongoing
                    </span>
                  )}
                </div>
                <div className="text-xs font-medium text-slate-300 mb-0.5">{edu.institution}</div>
                <div className="text-xs text-slate-500">{edu.location}</div>
              </div>
              <div className="text-right flex-shrink-0">
                <div className="text-sm font-bold text-cyan-400">{edu.grade}</div>
                <div className="text-xs text-slate-500">{edu.period}</div>
              </div>
            </div>

            <div>
              <div className="text-[10px] font-semibold text-slate-600 uppercase tracking-widest mb-2">
                Key Coursework
              </div>
              <div className="flex flex-wrap gap-1.5">
                {edu.coursework.map((course) => (
                  <span
                    key={course}
                    className="px-2 py-1 rounded-md text-[11px] font-medium bg-white/[0.04] border border-white/[0.07] text-slate-400"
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

  if (!standalone) {
    return (
      <div id="education" ref={ref}>
        {content}
      </div>
    );
  }

  return (
    <section id="education" ref={ref} className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        {content}
      </div>
    </section>
  );
}
