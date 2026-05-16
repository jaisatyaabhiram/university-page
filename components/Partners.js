const partners = [
  { name: "IBM", abbr: "IBM" },
  { name: "ISRO", abbr: "ISRO" },
  { name: "SAC", abbr: "SAC" },
  { name: "Yudiz", abbr: "Yudiz" },
  { name: "Coding Pro", abbr: "Coding Pro" },
  { name: "Dev", abbr: "Dev" },
  { name: "Aventure", abbr: "Aventure" },
  { name: "Virtual Height", abbr: "V-Height" },
  { name: "Asian-African Chambers", abbr: "AA-CC" },
  { name: "Samy", abbr: "Samy" },
];

// Duplicate for infinite loop
const all = [...partners, ...partners];

export default function Partners() {
  return (
    <section className="relative py-20 bg-navy-950 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-5 lg:px-10 mb-10">
        <div className="reveal text-center">
          <span className="text-gold-400 text-xs font-bold tracking-[0.25em] uppercase">
            Trusted by Industry Leaders
          </span>
          <h2 className="font-display text-2xl text-slate-300 mt-2">
            Our Academic & Industry Partners
          </h2>
        </div>
      </div>

      {/* Marquee */}
      <div className="marquee-wrapper relative">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-navy-950 to-transparent z-10 pointer-events-none" />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-navy-950 to-transparent z-10 pointer-events-none" />

        <div className="marquee-track py-4">
          {all.map((p, i) => (
            <div
              key={`${p.name}-${i}`}
              className="inline-flex items-center justify-center mx-6 glass-card rounded-xl px-7 py-4 border border-gold-400/10 hover:border-gold-400/25 transition-colors cursor-default flex-shrink-0"
            >
              <span className="text-slate-300 font-semibold text-sm tracking-wide whitespace-nowrap">
                {p.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />
    </section>
  );
}
