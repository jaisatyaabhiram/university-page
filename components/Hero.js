export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-navy-950">
      {/* Deep gradient background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-[#0a1628]" />
        {/* Radial gold glow top-right */}
        <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-gradient-radial from-gold-500/10 via-gold-500/3 to-transparent rounded-full translate-x-1/3 -translate-y-1/3" />
        {/* Radial blue glow bottom-left */}
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-radial from-blue-600/8 to-transparent rounded-full -translate-x-1/4 translate-y-1/4" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(240,194,75,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(240,194,75,0.8) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Floating orbit rings (decorative) */}
      <div className="absolute top-1/2 right-[8%] -translate-y-1/2 hidden xl:block pointer-events-none">
        <div className="relative w-80 h-80 animate-[spin_25s_linear_infinite]">
          <div className="absolute inset-0 rounded-full border border-gold-400/10" />
          <div className="absolute inset-8 rounded-full border border-gold-400/8" />
          <div className="absolute inset-16 rounded-full border border-gold-400/12" />
          {/* Dot on orbit */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-gold-400/60" />
          <div className="absolute bottom-12 right-3 w-1.5 h-1.5 rounded-full bg-gold-300/40" />
        </div>
        {/* Center emblem */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-gradient-to-br from-gold-400/20 to-gold-600/10 border border-gold-400/20 flex items-center justify-center">
          <span className="font-display text-gold-400 text-3xl font-bold">JG</span>
        </div>
      </div>

      {/* Hero content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-10 pt-32 pb-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-400/25 bg-gold-400/8 mb-8 animate-fade-in">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
            <span className="text-gold-300 text-xs font-semibold tracking-widest uppercase">
              Admissions Open 2026–27
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.08] text-white mb-6 animate-fade-up">
            Where{" "}
            <span className="shimmer-text">Knowledge</span>
            <br />
            Meets{" "}
            <span className="italic text-gold-300">Excellence.</span>
          </h1>

          {/* Sub */}
          <p
            className="text-slate-400 text-lg sm:text-xl leading-relaxed max-w-xl mb-10 animate-fade-up"
            style={{ animationDelay: "0.15s" }}
          >
            JG University — a UGC-approved, tech-driven institution shaping
            future-ready graduates through experiential learning, industry
            partnerships, and world-class faculty.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-wrap gap-4 animate-fade-up"
            style={{ animationDelay: "0.3s" }}
          >
            <a href="#programs" className="btn-primary px-7 py-3.5 rounded-xl text-base font-bold">
              Explore Programs
            </a>
            <a href="#about" className="btn-outline px-7 py-3.5 rounded-xl text-base font-semibold">
              About JGU
            </a>
          </div>

          {/* Quick trust signals */}
          <div
            className="mt-14 flex flex-wrap gap-x-8 gap-y-3 animate-fade-in"
            style={{ animationDelay: "0.5s" }}
          >
            {[
              { icon: "✦", text: "UGC Approved University" },
              { icon: "✦", text: "Since 1965 — ASIA Charitable Trust" },
              { icon: "✦", text: "17 Colleges & 3 Schools" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-2 text-sm text-slate-400">
                <span className="text-gold-400 text-[10px]">{item.icon}</span>
                {item.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy-950 to-transparent" />

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float">
        <span className="text-slate-500 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-gold-400/60 to-transparent" />
      </div>
    </section>
  );
}
