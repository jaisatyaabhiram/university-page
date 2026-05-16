"use client";
import { useState } from "react";

const programs = {
  Undergraduate: [
    { name: "BBA", duration: "3 Years", tag: "Management", color: "blue" },
    { name: "BBA (Hons)", duration: "4 Years", tag: "Management", color: "blue" },
    { name: "B.Com", duration: "3 Years", tag: "Commerce", color: "emerald" },
    { name: "B.Com (Hons) with ACCA", duration: "4 Years", tag: "Commerce", color: "emerald" },
    { name: "BCA", duration: "3 Years", tag: "Computing", color: "purple" },
    { name: "B.Tech — CSE", duration: "4 Years", tag: "Engineering", color: "orange" },
    { name: "B.Tech — AI & Data Science", duration: "4 Years", tag: "Engineering", color: "orange" },
    { name: "B.Tech — AI & ML", duration: "4 Years", tag: "Engineering", color: "orange" },
    { name: "iMBA", duration: "5 Years", tag: "Management", color: "blue" },
    { name: "B.Sc. — Quantum Computing", duration: "3–5 Years", tag: "Science", color: "cyan" },
    { name: "B.Sc. — Cyber & Digital Forensic", duration: "3–5 Years", tag: "Science", color: "cyan" },
    { name: "LL.B.", duration: "3 Years", tag: "Law", color: "red" },
  ],
  Postgraduate: [
    { name: "MBA", duration: "2 Years", tag: "Management", color: "blue" },
    { name: "M.Com (Hons)", duration: "2 Years", tag: "Commerce", color: "emerald" },
    { name: "MCA", duration: "2 Years", tag: "Computing", color: "purple" },
    { name: "MCA — AI & Full Stack", duration: "2 Years", tag: "Computing", color: "purple" },
    { name: "M.Sc. — Cyber Security", duration: "2 Years", tag: "Science", color: "cyan" },
    { name: "M.Sc. — Clinical Embryology", duration: "2 Years", tag: "Science", color: "cyan" },
    { name: "Masters in International Trade", duration: "2 Years", tag: "Management", color: "blue" },
    { name: "LL.M.", duration: "2 Years", tag: "Law", color: "red" },
  ],
  Doctoral: [
    { name: "Ph.D — Commerce", duration: "3–5 Years", tag: "Research", color: "gold" },
    { name: "Ph.D — Management", duration: "3–5 Years", tag: "Research", color: "gold" },
    { name: "Ph.D — Computing", duration: "3–5 Years", tag: "Research", color: "gold" },
    { name: "Ph.D — Law", duration: "3–5 Years", tag: "Research", color: "gold" },
    { name: "Ph.D — Interdisciplinary", duration: "3–5 Years", tag: "Research", color: "gold" },
  ],
  Certificates: [
    { name: "Data Science & AI/ML", duration: "Short Term", tag: "Tech", color: "purple" },
    { name: "Cyber Security", duration: "Short Term", tag: "Tech", color: "cyan" },
    { name: "Blockchain", duration: "Short Term", tag: "Tech", color: "orange" },
    { name: "Digital Marketing", duration: "Short Term", tag: "Business", color: "blue" },
    { name: "Full Stack Architect", duration: "Short Term", tag: "Tech", color: "purple" },
    { name: "Metaverse", duration: "Short Term", tag: "Tech", color: "pink" },
    { name: "Industrial IoT", duration: "Short Term", tag: "Tech", color: "orange" },
    { name: "Azure DevOps", duration: "Short Term", tag: "Tech", color: "blue" },
  ],
};

const tagColors = {
  blue: "bg-blue-500/15 text-blue-300 border-blue-500/20",
  emerald: "bg-emerald-500/15 text-emerald-300 border-emerald-500/20",
  purple: "bg-purple-500/15 text-purple-300 border-purple-500/20",
  orange: "bg-orange-500/15 text-orange-300 border-orange-500/20",
  cyan: "bg-cyan-500/15 text-cyan-300 border-cyan-500/20",
  red: "bg-red-500/15 text-red-300 border-red-500/20",
  gold: "bg-gold-400/15 text-gold-300 border-gold-400/20",
  pink: "bg-pink-500/15 text-pink-300 border-pink-500/20",
};

export default function Programs() {
  const [active, setActive] = useState("Undergraduate");
  const tabs = Object.keys(programs);

  return (
    <section id="programs" className="relative py-28 bg-navy-900 overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-radial from-blue-700/6 to-transparent rounded-full translate-x-1/2 -translate-y-1/4 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="reveal inline-flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-gold-400" />
            <span className="text-gold-400 text-xs font-bold tracking-[0.25em] uppercase">Academic Programs</span>
            <div className="w-8 h-px bg-gold-400" />
          </div>
          <h2 className="reveal font-display text-4xl lg:text-5xl font-bold text-white mb-4">
            Choose Your Path to{" "}
            <span className="shimmer-text">Success</span>
          </h2>
          <p className="reveal reveal-delay-1 text-slate-400 max-w-xl mx-auto">
            50+ industry-aligned programmes across management, commerce, computing, engineering, science, and law.
          </p>
        </div>

        {/* Tab bar */}
        <div className="reveal flex flex-wrap justify-center gap-2 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-250 border ${
                active === tab
                  ? "bg-gold-400 text-navy-950 border-gold-400 shadow-[0_0_20px_rgba(232,169,32,0.3)]"
                  : "border-gold-400/20 text-slate-400 hover:border-gold-400/40 hover:text-gold-300"
              }`}
            >
              {tab}
              <span className="ml-2 text-xs opacity-60">({programs[tab].length})</span>
            </button>
          ))}
        </div>

        {/* Program grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {programs[active].map((prog, i) => (
            <div
              key={prog.name}
              className="glass-card program-card rounded-xl p-5 cursor-pointer group"
              style={{ animationDelay: `${i * 0.04}s` }}
            >
              <div className="flex items-start justify-between mb-3">
                <span
                  className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded border ${tagColors[prog.color]}`}
                >
                  {prog.tag}
                </span>
                <span className="text-slate-500 text-xs">{prog.duration}</span>
              </div>
              <h3 className="text-white font-semibold text-sm leading-snug group-hover:text-gold-300 transition-colors">
                {prog.name}
              </h3>
              <div className="mt-3 flex items-center gap-1 text-gold-400 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                Learn more <span>→</span>
              </div>
            </div>
          ))}
        </div>

        {/* View all link */}
        <div className="reveal text-center mt-10">
          <a href="#contact" className="btn-outline px-6 py-3 rounded-xl text-sm font-semibold inline-block">
            Request Full Brochure
          </a>
        </div>
      </div>
    </section>
  );
}
