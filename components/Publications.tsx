"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink } from "lucide-react";

const publications = [
  {
    title: "CryptoGuard: Fortifying Social Media Defences Against Deepfake Onslaughts Through Cutting-Edge Cryptographic Modalities",
    venue: "International Conference on Intellectual Property and Technological Innovations",
    year: "2024",
    type: "Conference Paper",
    tag: "Cybersecurity",
    abstract:
      "Proposes a cryptographic framework for strengthening social media platform defences — addressing identity verification, content integrity, and end-to-end encryption mechanisms to counter modern threat vectors.",
    link: "https://e-sarthi.lpcps.org.in/uploads/ResearchDocument/2024/1/1065/18.AFREEN_SIDDIQUI.pdf",
    accentCls: "border-blue-400/30 dark:border-blue-400/20",
    tagCls: "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 border-slate-300 dark:border-slate-600",
  },
  {
    title: "Unravelling the Data Analytics Landscape: A Comprehensive Review of Methods, Types, and Applications",
    venue: "IRJMETS — International Research Journal of Modernization in Engineering Technology and Science",
    year: "2023",
    type: "Journal Article",
    tag: "Data Analytics",
    abstract:
      "An exploratory overview of the data analytics ecosystem — covering descriptive, diagnostic, predictive, and prescriptive analytics — with practical applications in modern enterprise environments.",
    link: "https://www.irjmets.com/uploadedfiles/paper/issue_12_december_2023/47788/final/fin_irjmets1703762625.pdf",
    accentCls: "border-sky-400/30 dark:border-sky-400/20",
    tagCls: "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 border-slate-300 dark:border-slate-600",
  },
];

interface Props { standalone?: boolean; }

export default function Publications({ standalone = true }: Props) {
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
        <div className="text-xs font-semibold text-[var(--accent-text)] uppercase tracking-widest mb-3">Research</div>
        <h2 className="section-title text-[var(--text-1)] mb-3">Publications</h2>
        <p className="text-[var(--text-2)] text-sm">Peer-reviewed research on data analytics and cybersecurity.</p>
      </motion.div>

      <div className="space-y-5">
        {publications.map((pub, i) => (
          <motion.div
            key={pub.title}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.12 }}
            className={`rounded-2xl border ${pub.accentCls} bg-[var(--bg-card)] p-5 shadow-sm hover:shadow-md transition-shadow duration-200`}
          >
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-600">
                {pub.type}
              </span>
              <span className={`px-2.5 py-1 rounded-md text-xs font-medium border ${pub.tagCls}`}>
                {pub.tag}
              </span>
              <span className="text-xs text-[var(--text-3)] ml-auto">{pub.year}</span>
            </div>
            <h3 className="text-sm font-bold text-[var(--text-1)] mb-2 leading-snug">{pub.title}</h3>
            <p className="text-xs text-[var(--accent-text)] mb-2">{pub.venue}</p>
            <p className="text-xs text-[var(--text-2)] leading-relaxed mb-4">{pub.abstract}</p>
            <a
              href={pub.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-text)] hover:text-[var(--accent)] transition-colors duration-200"
            >
              View Paper
              <ExternalLink size={12} />
            </a>
          </motion.div>
        ))}
      </div>
    </>
  );

  if (!standalone) return <div id="publications" ref={ref}>{content}</div>;
  return (
    <section id="publications" ref={ref} className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">{content}</div>
    </section>
  );
}
