"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, ExternalLink, MapPin, Copy, Check } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("muhammadshad2002@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" ref={ref} className="py-16 relative bg-[var(--bg-subtle)]">
      <div className="absolute top-0 left-0 right-0 h-px bg-[var(--border)]" />

      <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <div className="text-xs font-semibold text-[var(--accent-text)] uppercase tracking-widest mb-4">Contact</div>
          <h2 className="text-3xl font-bold text-[var(--text-1)] mb-3 tracking-tight">Let&apos;s work together</h2>
          <p className="text-[var(--text-2)] text-sm mb-8">
            Open to roles, collaborations, and conversations about AI engineering and distributed systems.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex flex-wrap items-center justify-center gap-6 mb-8"
          >
            <a href="mailto:muhammadshad2002@gmail.com" className="flex items-center gap-2 text-sm text-[var(--text-2)] hover:text-[var(--accent)] transition-colors duration-200">
              <Mail size={16} />
              muhammadshad2002@gmail.com
            </a>
            <span className="text-[var(--border-soft)] hidden sm:block">·</span>
            <a href="https://github.com/SaadAhmad04" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-[var(--text-2)] hover:text-[var(--text-1)] transition-colors duration-200">
              <ExternalLink size={16} />
              SaadAhmad04
            </a>
            <span className="text-[var(--border-soft)] hidden sm:block">·</span>
            <a href="https://www.linkedin.com/in/saad-ahmad-9a316621b/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-[var(--text-2)] hover:text-[var(--accent)] transition-colors duration-200">
              <ExternalLink size={16} />
              LinkedIn
            </a>
            <span className="text-[var(--border-soft)] hidden sm:block">·</span>
            <span className="flex items-center gap-1.5 text-sm text-[var(--text-3)]">
              <MapPin size={14} className="text-[var(--accent-text)]" />
              Hyderabad, India
            </span>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.25 }}>
            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm bg-[var(--accent)] text-white shadow-lg hover:opacity-90 hover:scale-105 transition-all duration-200"
            >
              {copied ? <><Check size={14} /> Copied!</> : <><Copy size={14} /> Copy Email</>}
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
