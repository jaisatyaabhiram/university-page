const strengths = [
  {
    icon: "⚡",
    title: "Immersive & Experiential Learning",
    desc: "Real-life projects, on-the-job training, and capstone projects embedded in every programme.",
    gradient: "from-yellow-500/10",
  },
  {
    icon: "🧠",
    title: "Whole Brain Learning Pedagogy",
    desc: "Future-proof technical skills paired with creative thinking — developing well-rounded professionals.",
    gradient: "from-purple-500/10",
  },
  {
    icon: "🤝",
    title: "Industry–Academia Faculty",
    desc: "Dynamic scholars with vast academic knowledge and real-world industry expertise guide every class.",
    gradient: "from-blue-500/10",
  },
  {
    icon: "🌐",
    title: "Interdisciplinary Approach",
    desc: "Students from diverse backgrounds collaborate to solve complex problems with fresh perspectives.",
    gradient: "from-emerald-500/10",
  },
  {
    icon: "🚀",
    title: "Full Pay On-the-Job Training",
    desc: "Cross-cultural and cross-sectoral internship opportunities prepare you for the global workplace.",
    gradient: "from-orange-500/10",
  },
  {
    icon: "🏛️",
    title: "World-Class Infrastructure",
    desc: "IIoT Labs, R&D + Incubation centres, Tech-enabled Library, and a fully Wi-Fi enabled campus.",
    gradient: "from-cyan-500/10",
  },
  {
    icon: "📜",
    title: "NEP 2020 & UGC Compliant",
    desc: "Programmes designed to the highest national standards, globally recognised and industry-validated.",
    gradient: "from-rose-500/10",
  },
  {
    icon: "🌍",
    title: "Global Partnerships",
    desc: "Collaborations with foreign universities for curriculum development and student exchange programmes.",
    gradient: "from-indigo-500/10",
  },
];

const salientFeatures = [
  "National Education Policy (NEP) 2020 Compliant",
  "Faculty with Industry Experience & Academic Expertise",
  "Foreign University Collaborations",
  "Hands-on Emerging Tech Experience",
  "Full Pay On-The-Job Training",
  "Cross-Cultural Internships",
  "Course-Embedded Capstone Projects",
  "24×7 Campus Facilities Access",
];

export default function Strengths() {
  return (
    <section id="strengths" className="relative py-28 bg-navy-950 overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-radial from-gold-500/5 to-transparent rounded-full translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal inline-flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-gold-400" />
            <span className="text-gold-400 text-xs font-bold tracking-[0.25em] uppercase">Why JG University</span>
            <div className="w-8 h-px bg-gold-400" />
          </div>
          <h2 className="reveal font-display text-4xl lg:text-5xl font-bold text-white mb-4">
            Built for the{" "}
            <span className="text-gold-400">Future</span>
          </h2>
          <p className="reveal reveal-delay-1 text-slate-400 max-w-lg mx-auto">
            Eight pillars that make JGU the right choice for tomorrow&apos;s leaders.
          </p>
        </div>

        {/* Strengths grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {strengths.map((s, i) => (
            <div
              key={s.title}
              className={`reveal reveal-delay-${(i % 4) + 1} glass-card program-card rounded-2xl p-6 bg-gradient-to-br ${s.gradient} to-transparent`}
            >
              <div className="text-3xl mb-4">{s.icon}</div>
              <h3 className="text-white font-semibold text-sm mb-2 leading-snug">{s.title}</h3>
              <p className="text-slate-400 text-xs leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Salient Features strip */}
        <div className="reveal glass-card rounded-2xl p-8 gold-glow">
          <h3 className="font-display text-xl text-gold-400 font-semibold mb-6 text-center">
            JG University Salient Features
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {salientFeatures.map((feat) => (
              <div key={feat} className="flex items-start gap-3">
                <span className="text-gold-400 text-sm mt-0.5 flex-shrink-0">✦</span>
                <span className="text-slate-300 text-sm leading-snug">{feat}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
