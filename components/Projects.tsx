"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";

const projects = [
  {
    name: "CS EduHub",
    slug: "cs-eduhub",
    tagline: "AI-powered EdTech platform for computer science learners",
    desc: "Full-stack educational platform with AI-assisted learning paths, interactive code execution, and LLM-powered Q&A. Supports structured curriculum delivery, progress tracking, and personalized recommendations.",
    tech: ["Flutter", "FastAPI", "Supabase", "LLM Integration", "Python"],
    github: "https://github.com/SaadAhmad04",
    border: "border-sky-400/30 dark:border-sky-400/20 hover:border-sky-400/60",
    tag: "EdTech · AI",
    screenshots: [
      "/assets/projects/cs-eduhub/screenshot-1.png",
      "/assets/projects/cs-eduhub/screenshot-2.png",
      "/assets/projects/cs-eduhub/screenshot-3.png",
    ],
  },
  {
    name: "QuickPost",
    slug: "quickpost",
    tagline: "Short-form video sharing with real-time social features",
    desc: "Mobile-first short video platform with vertical feed, like/follow mechanics, real-time notifications via Firebase, and cloud-based video storage. Designed for sub-second content delivery on low-bandwidth connections.",
    tech: ["Flutter", "Firebase", "Cloud Storage", "Firestore", "Real-time"],
    github: "https://github.com/SaadAhmad04/QuickPost",
    border: "border-blue-400/30 dark:border-blue-400/20 hover:border-blue-400/60",
    tag: "Social · Mobile",
    screenshots: [
      "/assets/projects/quickpost/screenshot-1.png",
      "/assets/projects/quickpost/screenshot-2.png",
      "/assets/projects/quickpost/screenshot-3.png",
    ],
  },
  {
    name: "ClosetHunt",
    slug: "closethunt",
    tagline: "E-commerce fashion app with integrated payments",
    desc: "End-to-end e-commerce mobile application for fashion retail with product browsing, cart management, order tracking, and Razorpay payment gateway integration. Firebase backend handles auth, inventory, and order state.",
    tech: ["Flutter", "Firebase", "Razorpay", "E-commerce", "Dart"],
    github: "https://github.com/SaadAhmad04/ClosetHunt",
    border: "border-violet-400/30 dark:border-violet-400/20 hover:border-violet-400/60",
    tag: "E-commerce · Mobile",
    screenshots: [
      "/assets/projects/closethunt/screenshot-1.png",
      "/assets/projects/closethunt/screenshot-2.png",
    ],
  },
];

function Carousel({ screenshots, name }: { screenshots: string[]; name: string }) {
  const [current, setCurrent] = useState(0);
  const [hovered, setHovered] = useState(false);
  const count = screenshots.length;
  const prev = useCallback(() => setCurrent((c) => (c - 1 + count) % count), [count]);
  const next = useCallback(() => setCurrent((c) => (c + 1) % count), [count]);

  useEffect(() => {
    if (hovered) return;
    const id = setInterval(next, 3000);
    return () => clearInterval(id);
  }, [hovered, next]);

  return (
    <div
      className="relative h-[220px] bg-[var(--bg-subtle)] border-b border-[var(--border)] overflow-hidden select-none"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {screenshots.map((src, i) => (
        <div
          key={src}
          className="absolute inset-0 transition-opacity duration-500"
          style={{ opacity: i === current ? 1 : 0, zIndex: i === current ? 1 : 0 }}
        >
          <Image src={src} alt={`${name} screenshot ${i + 1}`} fill className="object-cover" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
        </div>
      ))}
      <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/40 to-transparent z-10 pointer-events-none" />

      {count > 1 && (
        <>
          <button onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous" className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/50 border border-white/10 flex items-center justify-center text-white opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 hover:bg-black/70">
            <ChevronLeft size={16} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next" className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/50 border border-white/10 flex items-center justify-center text-white opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 hover:bg-black/70">
            <ChevronRight size={16} />
          </button>
        </>
      )}

      {count > 1 && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
          {screenshots.map((_, i) => (
            <button key={i} onClick={(e) => { e.stopPropagation(); setCurrent(i); }} aria-label={`Screenshot ${i + 1}`} className={`w-2 h-2 rounded-full transition-all duration-200 ${i === current ? "bg-white scale-110" : "bg-white/40 hover:bg-white/70"}`} />
          ))}
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className={`group relative rounded-2xl border ${project.border} bg-[var(--bg-card)] flex flex-col overflow-hidden transition-all duration-300 shadow-sm hover:shadow-lg`}
    >
      <Carousel screenshots={project.screenshots} name={project.name} />

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-medium text-[var(--text-3)]">{project.tag}</span>
        </div>
        <h3 className="text-xl font-bold text-[var(--text-1)] mb-1.5 group-hover:text-[var(--accent)] transition-colors duration-200">
          {project.name}
        </h3>
        <p className="text-sm font-medium text-[var(--text-2)] mb-3">{project.tagline}</p>
        <p className="text-sm text-[var(--text-2)] leading-relaxed flex-1 mb-5">{project.desc}</p>
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tech.map((t) => (
            <span key={t} className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-slate-100">
              {t}
            </span>
          ))}
        </div>
        <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-2)] hover:text-[var(--accent)] transition-colors duration-200 w-fit">
          <ExternalLink size={14} />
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
    <section id="projects" ref={ref} className="py-24 relative bg-[var(--bg-subtle)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <div className="text-xs font-semibold text-[var(--accent-text)] uppercase tracking-widest mb-3">Projects</div>
          <h2 className="section-title text-[var(--text-1)] mb-3">Things I&apos;ve Built</h2>
          <p className="text-[var(--text-2)] max-w-xl">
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
          <a href="https://github.com/SaadAhmad04" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-[var(--text-3)] hover:text-[var(--accent)] transition-colors duration-200">
            <ExternalLink size={16} />
            See all projects on GitHub →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
