import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AgenticEngineering from "@/components/AgenticEngineering";
import FeaturedWork from "@/components/FeaturedWork";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Publications from "@/components/Publications";
import Achievements from "@/components/Achievements";
import Education from "@/components/Education";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative overflow-hidden">
        <Hero />
        <AgenticEngineering />
        <FeaturedWork />
        <Experience />
        <Projects />

        {/* Skills (55%) + Publications (45%) side by side on desktop */}
        <section id="skills-section" className="py-0">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-0 lg:gap-12 py-24">
              <div className="lg:w-[55%]">
                <Skills standalone={false} />
              </div>
              <div className="lg:w-[45%] border-t border-white/5 lg:border-t-0 lg:border-l lg:border-white/5 pt-16 lg:pt-0 lg:pl-12">
                <Publications standalone={false} />
              </div>
            </div>
          </div>
        </section>

        {/* Achievements (55%) + Education (45%) side by side on desktop */}
        <section id="background" className="py-0 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-0 lg:gap-12 py-24">
              <div className="lg:w-[55%]">
                <Achievements standalone={false} showCertifications={false} showScholarships={true} />
              </div>
              <div className="lg:w-[45%] border-t border-white/5 lg:border-t-0 lg:border-l lg:border-white/5 pt-16 lg:pt-0 lg:pl-12">
                <Education standalone={false} />
              </div>
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <footer className="border-t border-white/5 py-8 text-center text-sm text-slate-500">
        <p>
          Built by{" "}
          <span className="text-cyan-400 font-medium">Saad Ahmad</span> — 2026
        </p>
      </footer>
    </>
  );
}
