"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Search, BarChart2, Blocks, ClipboardList, Code2,
  GitPullRequest, FlaskConical, ShieldCheck, GitBranch, Rocket,
  Settings2, Kanban, ScanSearch, BookOpen, BadgeCheck,
} from "lucide-react";

const agents = [
  { Icon: Search,        name: "Scout",        desc: "Discovers context - scans codebase, reads specs, maps the problem space" },
  { Icon: BarChart2,     name: "Analyst",       desc: "Breaks down requirements, estimates complexity, flags risks and unknowns" },
  { Icon: Blocks,        name: "Architect",     desc: "Designs system structure, chooses patterns, produces technical blueprints" },
  { Icon: ClipboardList, name: "Planner",       desc: "Converts blueprints into ordered task graphs with dependencies and milestones" },
  { Icon: Code2,         name: "Coder",         desc: "Writes production-grade implementation aligned to the agreed architecture" },
  { Icon: GitPullRequest,name: "Reviewer",      desc: "Audits diffs for correctness, style, security, and standards compliance" },
  { Icon: FlaskConical,  name: "Tester",        desc: "Generates unit, integration, and edge-case test suites from specs" },
  { Icon: ShieldCheck,   name: "Guardian",      desc: "Scans for vulnerabilities, validates Quality Gate thresholds in SonarQube" },
  { Icon: GitBranch,     name: "Pipeline-Ops",  desc: "Manages Jenkins CI/CD - triggers, monitors, parses logs, reports status" },
  { Icon: Rocket,        name: "Release-Pilot", desc: "Orchestrates versioning, changelogs, tagging, and deployment promotion" },
];

const workflows = [
  { label: "Feature",         cls: "border-sky-400/40  bg-sky-400/10  text-sky-600  dark:text-sky-300" },
  { label: "Complex Feature", cls: "border-blue-400/40 bg-blue-400/10 text-blue-600 dark:text-blue-300" },
  { label: "Simple Bugfix",   cls: "border-emerald-400/40 bg-emerald-400/10 text-emerald-600 dark:text-emerald-300" },
  { label: "Hotfix",          cls: "border-orange-400/40 bg-orange-400/10 text-orange-600 dark:text-orange-300" },
  { label: "Release",         cls: "border-violet-400/40 bg-violet-400/10 text-violet-600 dark:text-violet-300" },
  { label: "Spike",           cls: "border-pink-400/40  bg-pink-400/10  text-pink-600  dark:text-pink-300" },
];

const certifications = [
  {
    name: "Claude Certified Architect - Foundations",
    issuer: "Anthropic",
    note: "AI Fluency · Intro to Agent Skills · Claude Code in Action · Claude 101",
    link: "https://www.credly.com/badges/51c18d4d-11f5-43a8-8b84-505d02bda6d3",
  },
  {
    name: "Gemini Enterprise Agent Development",
    issuer: "Google Cloud",
    note: "Agentic frameworks · Vertex AI · Enterprise integration patterns",
    link: "https://www.credly.com/go/wLJAtIVB",
  },
  {
    name: "OpenAI Cyber Deployment Practitioner",
    issuer: "OpenAI Partner Network",
    note: "Security-first AI deployment · Responsible AI practices",
    link: "https://oaipartnernetwork.credential.net/a1befbd8-1895-41e2-89ee-17d9ba559633#acc.beUDsXlH",
  },
  {
    name: "GitHub Copilot Fundamentals (GH 300)",
    issuer: "GitHub × Microsoft",
    note: "AI-assisted development · Prompt engineering for code generation",
    link: "https://learn.microsoft.com/en-us/users/saadahmad-5069/credentials/certification/github-copilot?tab=credentials-tab",
  },
];

const mcpTools = [
  { name: "Jenkins",    Icon: Settings2,   desc: "Build trigger & log analysis" },
  { name: "Jira",       Icon: Kanban,      desc: "Issue tracking & sprint management" },
  { name: "SonarQube",  Icon: ScanSearch,  desc: "Quality gate enforcement" },
  { name: "Confluence", Icon: BookOpen,    desc: "Documentation & KB access" },
];

const contributions = [
  "Designed the multi-agent orchestration layer and inter-agent communication protocol using a shared context store",
  "Implemented memory persistence across agent invocations using structured project context snapshots",
  "Built MCP server integrations for Jenkins, Jira, SonarQube, and Confluence enabling tool-calling from agent workflows",
  "Built AgentOps observability layer with Loki, Grafana, and AI-driven dashboard for natural language system health queries",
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
      className="group relative rounded-xl p-4 cursor-default bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--accent)]/40 hover:shadow-md transition-all duration-300 text-center"
    >
      <div className="mb-3 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--accent-soft)]">
        <agent.Icon size={18} className="text-[var(--accent)]" />
      </div>
      <div className="font-semibold text-[var(--text-1)] text-sm mb-2 group-hover:text-[var(--accent)] transition-colors duration-200">
        {agent.name}
      </div>
      <div className="text-xs text-[var(--text-2)] leading-relaxed">
        {agent.desc}
      </div>
    </motion.div>
  );
}

export default function AgenticEngineering() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="agentic" ref={ref} className="relative py-28 overflow-hidden bg-[var(--bg-subtle)]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/20 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="text-xs font-semibold text-[var(--accent-text)] uppercase tracking-widest mb-3">AI Engineering</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text-1)] mb-5 tracking-tight">
            AI-Native Software Engineering
          </h2>
          <p className="max-w-3xl mx-auto text-[var(--text-2)] text-lg leading-relaxed">
            Built multi-agent development frameworks at EPAM that automate the software development lifecycle
            using specialized AI agents. Each agent owned a specific SDLC phase, communicated through orchestrated
            workflows, retained project memory, and integrated with enterprise tools via MCP servers.
          </p>
        </motion.div>

        {/* Professional Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-16"
        >
          <h3 className="text-sm font-semibold text-[var(--text-2)] uppercase tracking-widest mb-6 text-center">
            Professional Certifications
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certifications.map((cert, i) => (
              <motion.a
                key={cert.name}
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 15 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.15 + i * 0.08 }}
                className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-4 py-3.5 hover:border-[var(--accent)]/30 hover:shadow-sm transition-all duration-200 shadow-sm cursor-pointer"
              >
                <div className="w-8 h-8 rounded-lg bg-[var(--accent-soft)] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <BadgeCheck size={16} className="text-[var(--accent)]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm text-[var(--text-1)] hover:text-[var(--accent)] transition-colors">{cert.name}</div>
                  <div className="text-xs text-[var(--text-2)]">{cert.issuer}</div>
                  {cert.note && <div className="text-[10px] text-[var(--text-3)] mt-0.5">{cert.note}</div>}
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Agent Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mb-14"
        >
          <h3 className="text-sm font-semibold text-[var(--text-2)] uppercase tracking-widest mb-6 text-center">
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
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 shadow-sm"
          >
            <h3 className="text-sm font-semibold text-[var(--text-2)] uppercase tracking-widest mb-5">
              Workflow Types
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {workflows.map((wf) => (
                <span key={wf.label} className={`px-4 py-2 rounded-full text-sm font-medium border ${wf.cls}`}>
                  {wf.label}
                </span>
              ))}
            </div>
            <p className="mt-4 text-xs text-[var(--text-3)] leading-relaxed">
              Each workflow type routes through a purpose-built agent sequence - optimized for speed,
              thoroughness, or safety depending on the task classification.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 shadow-sm"
          >
            <h3 className="text-sm font-semibold text-[var(--text-2)] uppercase tracking-widest mb-5">
              MCP Server Integrations
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {mcpTools.map((tool) => (
                <div
                  key={tool.name}
                  className="flex items-start gap-3 p-3 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] hover:border-[var(--accent)]/30 transition-colors duration-200"
                >
                  <div className="w-8 h-8 rounded-lg bg-[var(--accent-soft)] flex items-center justify-center flex-shrink-0">
                    <tool.Icon size={16} className="text-[var(--accent)]" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[var(--text-1)]">{tool.name}</div>
                    <div className="text-xs text-[var(--text-2)]">{tool.desc}</div>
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
          className="rounded-2xl border border-[var(--accent)]/20 bg-[var(--accent-soft)] p-8"
        >
          <h3 className="text-sm font-semibold text-[var(--text-2)] uppercase tracking-widest mb-6">
            My Contributions
          </h3>
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
            {contributions.map((c, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-[var(--text-2)] leading-relaxed">
                <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-[var(--accent)]/15 border border-[var(--accent)]/30 flex items-center justify-center text-[10px] font-bold text-[var(--accent-text)]">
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
