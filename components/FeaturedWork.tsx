"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const techBadges = [
  "Java", "Spring Boot", "Consistent Hashing", "Quorum Replication",
  "Fault Tolerance", "Jenkins CI/CD", "Azure", "Docker", "REST APIs",
];

const highlights = [
  { label: "Performance", desc: "Achieved p99 read latency under 10ms and write latency under 20ms under production load" },
  { label: "Consistent Hashing", desc: "Virtual node ring ensures balanced data distribution and minimal key remapping on node changes" },
  { label: "Fault Tolerance", desc: "Automatic failover with replica promotion when a primary node becomes unreachable" },
  { label: "Quorum Replication", desc: "Write quorum of N/2+1 guarantees durability; read quorum enables strong consistency" },
  { label: "Jenkins CI/CD", desc: "Automated build, test, and deployment pipeline with SonarQube quality gate enforcement" },
  { label: "Azure Deployment", desc: "Containerized nodes deployed on Azure Container Instances with health monitoring" },
];

export default function FeaturedWork() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="featured-work" ref={ref} className="py-24 relative">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="text-xs font-semibold text-[var(--accent-text)] uppercase tracking-widest mb-3">Featured Work</div>
          <h2 className="section-title text-[var(--text-1)] mb-4">Distributed In-Memory Caching System</h2>
          <p className="text-[var(--text-2)] text-base">@ EPAM Systems - Production-grade distributed cache built from first principles</p>
        </motion.div>

        {/* Description + bullets */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 mb-10 shadow-sm"
        >
          <p className="text-[var(--text-2)] leading-relaxed mb-6">
            Designed and implemented a distributed in-memory caching system capable of horizontal scaling
            across multiple nodes. The system employs consistent hashing with virtual nodes to distribute
            keys uniformly and minimize redistribution overhead during cluster topology changes.
          </p>
          <div className="space-y-4">
            {highlights.map((h, i) => (
              <motion.div
                key={h.label}
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.15 + i * 0.08 }}
                className="flex gap-3 items-start"
              >
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--accent)] flex-shrink-0" />
                <div>
                  <span className="text-sm font-semibold text-[var(--text-1)]">{h.label}: </span>
                  <span className="text-sm text-[var(--text-2)]">{h.desc}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tech badges */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          <div className="text-xs font-semibold text-[var(--text-3)] uppercase tracking-widest mb-3">Tech Stack</div>
          <div className="flex flex-wrap gap-2">
            {techBadges.map((badge) => (
              <span
                key={badge}
                className="px-3 py-1.5 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-slate-100 hover:border-[var(--accent)]/60 hover:text-[var(--accent-text)] transition-colors duration-200"
              >
                {badge}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
