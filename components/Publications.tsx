"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const publications = [
  {
    title: "Unravelling the Data Analytics Landscape",
    venue: "IRJMETS — International Research Journal of Modernization in Engineering Technology and Science",
    year: "2023",
    type: "Journal Article",
    abstract:
      "An exploratory overview of the data analytics ecosystem — covering descriptive, diagnostic, predictive, and prescriptive analytics — with practical applications in modern enterprise environments.",
    color: "from-cyan-500/10 to-transparent border-cyan-500/15",
    tag: "Data Analytics",
  },
  {
    title: "CryptoGuard: Fortifying Social Media Defences Against Modern Threats",
    venue: "International Conference on Emerging Technologies and Innovations",
    year: "2024",
    type: "Conference Paper",
    abstract:
      "Proposes a cryptographic framework for strengthening social media platform defences — addressing identity verification, content integrity, and end-to-end encryption mechanisms to counter modern threat vectors.",
    color: "from-blue-500/10 to-transparent border-blue-500/15",
    tag: "Cybersecurity",
  },
];

interface Props {
  standalone?: boolean;
}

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
        <div className="text-xs font-semibold text-cyan-500 uppercase tracking-widest mb-3">
          Research
        </div>
        <h2 className="section-title text-white mb-3">Publications</h2>
        <p className="text-slate-400 text-sm">
          Peer-reviewed research on data analytics and cybersecurity.
        </p>
      </motion.div>

      <div className="space-y-5">
        {publications.map((pub, i) => (
          <motion.div
            key={pub.title}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.12 }}
            className={`rounded-2xl border bg-gradient-to-br ${pub.color} p-5 hover:border-cyan-500/30 transition-colors duration-300`}
          >
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-white/[0.06] text-slate-400 border border-white/[0.08]">
                {pub.type}
              </span>
              <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                {pub.tag}
              </span>
              <span className="text-xs text-slate-600 ml-auto">{pub.year}</span>
            </div>

            <h3 className="text-sm font-bold text-white mb-2 leading-snug">{pub.title}</h3>
            <p className="text-xs text-cyan-400/70 mb-2">{pub.venue}</p>
            <p className="text-xs text-slate-500 leading-relaxed">{pub.abstract}</p>
          </motion.div>
        ))}
      </div>
    </>
  );

  if (!standalone) {
    return (
      <div id="publications" ref={ref}>
        {content}
      </div>
    );
  }

  return (
    <section id="publications" ref={ref} className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        {content}
      </div>
    </section>
  );
}
