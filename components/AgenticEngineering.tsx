"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const agents = [
  { emoji: "🔍", name: "Scout", desc: "Discovers context — scans codebase, reads specs, maps the problem space" },
  { emoji: "📊", name: "Analyst", desc: "Breaks down requirements, estimates complexity, flags risks and unknowns" },
  { emoji: "📐", name: "Architect", desc: "Designs system structure, chooses patterns, produces technical blueprints" },
  { emoji: "📋", name: "Planner", desc: "Converts blueprints into ordered task graphs with dependencies and milestones" },
  { emoji: "💻", name: "Coder", desc: "Writes production-grade implementation aligned to the agreed architecture" },
  { emoji: "🔎", name: "Reviewer", desc: "Audits diffs for correctness, style, security, and standards compliance" },
  { emoji: "🧪", name: "Tester", desc: "Generates unit, integration, and edge-case test suites from specs" },
  { emoji: "🛡️", name: "Guardian", desc: "Scans for vulnerabilities, validates Quality Gate thresholds in SonarQube" },
  { emoji: "⚙️", name: "Pipeline-Ops", desc: "Manages Jenkins CI/CD — triggers, monitors, parses logs, reports status" },
  { emoji: "🚀", name: "Release-Pilot", desc: "Orchestrates versioning, changelogs, tagging, and deployment promotion" },
];

const workflows = [
  { label: "Feature", color: "from-cyan-500/20 to-cyan-500/5 border-cyan-500/30 text-cyan-300" },
  { label: "Complex Feature", color: "from-blue-500/20 to-blue-500/5 border-blue-500/30 text-blue-300" },
  { label: "Simple Bugfix", color: "from-emerald-500/20 to-emerald-500/5 border-emerald-500/30 text-emerald-300" },
  { label: "Hotfix", color: "from-orange-500/20 to-orange-500/5 border-orange-500/30 text-orange-300" },
  { label: "Release", color: "from-violet-500/20 to-violet-500/5 border-violet-500/30 text-violet-300" },
  { label: "Spike", color: "from-pink-500/20 to-pink-500/5 border-pink-500/30 text-pink-300" },
];

const mcpTools = [
  { name: "Jenkins", icon: "⚙️", desc: "Build trigger & log analysis" },
  { name: "Jira", icon: "📌", desc: "Issue tracking & sprint management" },
  { name: "SonarQube", icon: "🔬", desc: "Quality gate enforcement" },
  { name: "Confluence", icon: "📚", desc: "Documentation & KB access" },
];

const contributions = [
  "Designed the multi-agent orchestration layer and inter-agent communication protocol using a shared context store",
  "Implemented memory persistence across agent invocations using structured project context snapshots",
  "Built MCP server integrations for Jenkins, Jira, SonarQube, and Confluence enabling tool-calling from agent workflows",
  "Developed the workflow routing logic that maps task types (Feature, Hotfix, Release) to optimal agent sequences",
  "Contributed to the Coder and Reviewer agent prompts with domain-specific guardrails for enterprise code quality",
  "Participated in iterative prompt engineering and evaluation loops to improve agent reliability and output consistency",
];

function AgentCard({ agent, index }: { agent: typeof agents[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ scale: 1.03, y: -4 }}
      className="group relative rounded-xl p-4 cursor-default
        bg-gradient-to-br from-white/[0.04] to-transparent
        border border-white/[0.06]
        hover:border-cyan-500/30
        hover:shadow-lg hover:shadow-cyan-500/10
        transition-all duration-300"
    >
      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-cyan-500/0 to-cyan-500/0 group-hover:from-cyan-500/5 group-hover:to-transparent transition-all duration-300" />
      <div className="relative">
        <div className="text-2xl mb-2">{agent.emoji}</div>
        <div className="font-semibold text-white text-sm mb-1 group-hover:text-cyan-300 transition-colors duration-200">
          {agent.name}
        </div>
        <div className="text-xs text-slate-500 leading-relaxed group-hover:text-slate-400 transition-colors duration-200">
          {agent.desc}
        </div>
      </div>
    </motion.div>
  );
}

export default function AgenticEngineering() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="agentic" ref={ref} className="relative py-28 overflow-hidden">
      {/* Premium background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-950/10 to-transparent" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(6,182,212,0.8) 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full bg-cyan-500/5 blur-[150px] pointer-events-none" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 mb-6 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Flagship Project · EPAM Systems
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5 tracking-tight">
            AI-Native Software Engineering
          </h2>
          <p className="max-w-3xl mx-auto text-slate-400 text-lg leading-relaxed">
            Working on multi-agent development frameworks at EPAM that automate the software development lifecycle
            using specialized AI agents. Each agent owns a specific SDLC phase, communicates through orchestrated
            workflows, retains project memory, and integrates with enterprise tools via MCP servers.
          </p>
        </motion.div>

        {/* Agent Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mb-14"
        >
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-6 text-center">
            The Agent Roster
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {agents.map((agent, i) => (
              <AgentCard key={agent.name} agent={agent} index={i} />
            ))}
          </div>
        </motion.div>

        {/* Workflow pills + MCP row */}
        <div className="grid lg:grid-cols-2 gap-8 mb-14">
          {/* Workflows */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6"
          >
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-5">
              Workflow Types
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {workflows.map((wf) => (
                <span
                  key={wf.label}
                  className={`px-4 py-2 rounded-full text-sm font-medium border bg-gradient-to-r ${wf.color} backdrop-blur-sm`}
                >
                  {wf.label}
                </span>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-600 leading-relaxed">
              Each workflow type routes through a purpose-built agent sequence — optimized for speed,
              thoroughness, or safety depending on the task classification.
            </p>
          </motion.div>

          {/* MCP Integrations */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6"
          >
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-5">
              MCP Server Integrations
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {mcpTools.map((tool) => (
                <div
                  key={tool.name}
                  className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:border-cyan-500/20 transition-colors duration-200"
                >
                  <span className="text-xl">{tool.icon}</span>
                  <div>
                    <div className="text-sm font-semibold text-white">{tool.name}</div>
                    <div className="text-xs text-slate-500">{tool.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Contributions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="rounded-2xl border border-cyan-500/15 bg-gradient-to-br from-cyan-950/20 to-transparent p-8"
        >
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-6">
            My Contributions
          </h3>
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
            {contributions.map((c, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-slate-400 leading-relaxed">
                <span className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-[10px] font-bold text-cyan-400">
                  {i + 1}
                </span>
                {c}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
