"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const projects = [
  {
    name: "CS EduHub",
    slug: "cs-eduhub",
    tagline: "AI-powered EdTech platform for computer science learners",
    desc: "Full-stack educational platform with AI-assisted learning paths, interactive code execution, and LLM-powered Q&A. Supports structured curriculum delivery, progress tracking, and personalized recommendations.",
    tech: ["Flutter", "FastAPI", "Supabase", "LLM Integration", "Python"],
    github: "https://github.com/SaadAhmad04",
    gradient: "from-cyan-500/10 to-cyan-500/0",
    border: "border-cyan-500/15 hover:border-cyan-500/40",
    tag: "EdTech · AI",
    icon: "🎓",
    screenshotBg: "from-cyan-950/60 to-cyan-900/20",
  },
  {
    name: "QuickPost",
    slug: "quickpost",
    tagline: "Short-form video sharing with real-time social features",
    desc: "Mobile-first short video platform with vertical feed, like/follow mechanics, real-time notifications via Firebase, and cloud-based video storage. Designed for sub-second content delivery on low-bandwidth connections.",
    tech: ["Flutter", "Firebase", "Cloud Storage", "Firestore", "Real-time"],
    github: "https://github.com/SaadAhmad04/QuickPost",
    gradient: "from-blue-500/10 to-blue-500/0",
    border: "border-blue-500/15 hover:border-blue-500/40",
    tag: "Social · Mobile",
    icon: "🎬",
    screenshotBg: "from-blue-950/60 to-blue-900/20",
  },
  {
    name: "ClosetHunt",
    slug: "closethunt",
    tagline: "E-commerce fashion app with integrated payments",
    desc: "End-to-end e-commerce mobile application for fashion retail with product browsing, cart management, order tracking, and Razorpay payment gateway integration. Firebase backend handles auth, inventory, and order state.",
    tech: ["Flutter", "Firebase", "Razorpay", "E-commerce", "Dart"],
    github: "https://github.com/SaadAhmad04/ClosetHunt",
    gradient: "from-violet-500/10 to-violet-500/0",
    border: "border-violet-500/15 hover:border-violet-500/40",
    tag: "E-commerce · Mobile",
    icon: "👗",
    screenshotBg: "from-violet-950/60 to-violet-900/20",
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className={`group relative rounded-2xl border ${project.border} bg-gradient-to-br ${project.gradient} to-transparent flex flex-col overflow-hidden transition-all duration-300`}
    >
      {/* Screenshot area — ~200px height */}
      <div
        className={`relative h-[200px] bg-gradient-to-br ${project.screenshotBg} border-b border-white/[0.05] flex flex-col items-center justify-center gap-2 overflow-hidden`}
      >
        {/* Place screenshot at /assets/projects/[project-slug]/screenshot.png */}
        <span className="text-4xl opacity-40">{project.icon}</span>
        <span className="text-xs text-slate-600 font-mono">App Screenshot</span>
        <span className="text-[10px] text-slate-700 font-mono">
          /assets/projects/{project.slug}/screenshot.png
        </span>
        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
      </div>

      {/* Card content below the image */}
      <div className="p-6 flex flex-col flex-1">
        {/* Tag + icon row */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-medium text-slate-500">{project.tag}</span>
          <span className="text-xl">{project.icon}</span>
        </div>

        {/* Name */}
        <h3 className="text-xl font-bold text-white mb-1.5 group-hover:text-cyan-300 transition-colors duration-200">
          {project.name}
        </h3>
        <p className="text-sm font-medium text-slate-400 mb-3">{project.tagline}</p>
        <p className="text-sm text-slate-500 leading-relaxed flex-1 mb-5">{project.desc}</p>

        {/* Tech */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 rounded-md text-xs font-medium bg-white/[0.04] border border-white/[0.07] text-slate-400"
            >
              {t}
            </span>
          ))}
        </div>

        {/* GitHub link */}
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white transition-colors duration-200 w-fit"
        >
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
          </svg>
          View on GitHub
        </a>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" ref={ref} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <div className="text-xs font-semibold text-cyan-500 uppercase tracking-widest mb-3">
            Projects
          </div>
          <h2 className="section-title text-white mb-3">Things I&apos;ve Built</h2>
          <p className="text-slate-400 max-w-xl">
            A selection of personal and open-source projects spanning mobile apps, AI integrations, and full-stack platforms.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
          className="mt-10 text-center"
        >
          <a
            href="https://github.com/SaadAhmad04"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-cyan-400 transition-colors duration-200"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
            See all projects on GitHub →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
