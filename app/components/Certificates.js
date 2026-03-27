"use client";
import { certificates } from "../data";

function CertCard({ cert }) {
  return (
    <a
      href={cert.link}
      target="_blank"
      rel="noopener noreferrer"
      className="glass-card rounded-2xl overflow-hidden flex flex-col hover:scale-[1.02] hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/15 transition-all duration-300 group cursor-pointer"
    >
      {/* Image preview */}
      <div className="relative w-full bg-white overflow-hidden" style={{ aspectRatio: "4/3" }}>
        <img
          src={cert.image}
          alt={cert.title}
          className="w-full h-full object-contain"
        />

        {/* Hover overlay — "Open Certificate" */}
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-purple-600/90 text-white text-xs font-semibold shadow-lg">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            Open Certificate
          </div>
        </div>
      </div>

      {/* Title */}
      <div className="p-5 border-t border-white/5">
        <h3 className="text-white font-semibold text-sm leading-snug group-hover:text-purple-300 transition-colors duration-300">
          {cert.title}
        </h3>
      </div>
    </a>
  );
}

export default function Certificates() {
  return (
    <section id="certificates" className="relative py-28 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/5 to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-purple-400 text-sm font-semibold tracking-widest uppercase mb-3">
            Achievements
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white">
            Certificates
          </h2>
          <div className="mt-4 mx-auto w-20 h-1 rounded-full bg-gradient-to-r from-purple-500 to-blue-500" />
          <p className="mt-4 text-gray-400 text-sm">
            {certificates.length} certificate{certificates.length !== 1 ? "s" : ""} earned · click to view full size
          </p>
        </div>

        {/* Responsive 2-col grid, centered */}
        <div className="grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {certificates.map((cert) => (
            <CertCard key={cert.id} cert={cert} />
          ))}
        </div>
      </div>
    </section>
  );
}
