"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const techBadges = [
  "Java", "Spring Boot", "Consistent Hashing", "Quorum Replication",
  "Fault Tolerance", "Jenkins CI/CD", "Azure", "Docker", "REST APIs",
];

const highlights = [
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
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <div className="text-xs font-semibold text-cyan-500 uppercase tracking-widest mb-3">
            Featured Work
          </div>
          <h2 className="section-title text-white mb-4">
            Distributed In-Memory Caching System
          </h2>
          <p className="text-slate-400 text-base">
            @ EPAM Systems — Production-grade distributed cache built from first principles
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 items-center">
          {/* Left: Details — left-aligned throughout */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-3 space-y-6"
          >
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6">
              <p className="text-slate-300 leading-relaxed mb-6 text-left">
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
                    transition={{ delay: 0.2 + i * 0.08 }}
                    className="flex gap-3 items-start text-left"
                  >
                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                    <div>
                      <span className="text-sm font-semibold text-white">{h.label}: </span>
                      <span className="text-sm text-slate-400">{h.desc}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Tech badges — left-aligned */}
            <div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                Tech Stack
              </div>
              <div className="flex flex-wrap gap-2">
                {techBadges.map((badge) => (
                  <span
                    key={badge}
                    className="px-3 py-1.5 rounded-md text-xs font-medium bg-white/[0.04] border border-white/[0.07] text-slate-300 hover:border-cyan-500/30 hover:text-cyan-300 transition-colors duration-200"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Architecture diagram — vertically centered via items-center on parent grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2 self-stretch flex"
          >
            <div className="w-full rounded-2xl border border-dashed border-cyan-500/20 bg-cyan-500/[0.02] flex flex-col items-center justify-center gap-4 p-8 min-h-[320px]">
              <div className="font-mono text-xs text-slate-600 leading-relaxed text-center select-none">
                <div className="text-cyan-500/50 mb-4">[ Architecture Diagram ]</div>
                <div className="flex flex-col items-center gap-1">
                  <div className="border border-cyan-500/20 rounded px-4 py-1.5 text-cyan-500/60">Client</div>
                  <div className="text-slate-700">↓</div>
                  <div className="border border-blue-500/20 rounded px-4 py-1.5 text-blue-400/60">Load Balancer</div>
                  <div className="text-slate-700">↓</div>
                  <div className="flex gap-3">
                    <div className="border border-white/10 rounded px-3 py-1 text-slate-500">Node A</div>
                    <div className="border border-white/10 rounded px-3 py-1 text-slate-500">Node B</div>
                    <div className="border border-white/10 rounded px-3 py-1 text-slate-500">Node C</div>
                  </div>
                  <div className="text-slate-700">↕ Replication</div>
                  <div className="border border-emerald-500/20 rounded px-4 py-1.5 text-emerald-500/60">Quorum (N/2+1)</div>
                </div>
              </div>
              <p className="text-xs text-slate-600 text-center mt-2">
                Architecture diagram —{" "}
                <span className="text-cyan-500/60">public/assets/projects/</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
