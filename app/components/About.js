"use client";
import { personalInfo, projects, certificates } from "../data";

export default function About() {
  const stats = [
    { value: `${projects.length}`, label: "Projects Built" },
    { value: `${certificates.length}`, label: "Certificates" },
    { value: personalInfo.cgpa, label: "CGPA" },
    { value: "∞", label: "Curiosity" },
  ];

  return (
    <section id="about" className="relative py-28 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-purple-400 text-sm font-semibold tracking-widest uppercase mb-3">
            Who I Am
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white">
            About <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="mt-4 mx-auto w-20 h-1 rounded-full bg-gradient-to-r from-purple-500 to-blue-500" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Bio card */}
          <div className="glass-card p-8 rounded-3xl animate-fade-in">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                <span className="text-xl">👩‍💻</span>
              </div>
              <h3 className="text-white font-bold text-xl">Metpally Akshaya</h3>
            </div>
            <p className="text-gray-300 text-base leading-relaxed mb-6">
              {personalInfo.intro}
            </p>
            <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20">
              <p className="text-purple-300 font-medium italic text-base">
                &ldquo;{personalInfo.bio}&rdquo;
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {["AI/ML Enthusiast", "Web Developer", "Problem Solver"].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-purple-600/30 to-blue-600/30 border border-purple-500/30 text-purple-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Stats grid — counts are driven by data.js */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((s) => (
              <div
                key={s.label}
                className="glass-card p-6 rounded-2xl text-center hover:scale-105 hover:border-purple-500/50 transition-all duration-300 group"
              >
                <p className="text-4xl font-extrabold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
                  {s.value}
                </p>
                <p className="text-gray-400 text-sm font-medium">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
