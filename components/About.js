export default function About() {
  return (
    <section id="about" className="relative py-28 bg-navy-950 overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-gradient-radial from-gold-500/6 to-transparent rounded-full -translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        {/* Section tag */}
        <div className="reveal flex items-center gap-3 mb-4">
          <div className="w-8 h-px bg-gold-400" />
          <span className="text-gold-400 text-xs font-bold tracking-[0.25em] uppercase">Who We Are</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — Text */}
          <div>
            <h2 className="reveal font-display text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              A New Age{" "}
              <span className="text-gold-400">Tech-Driven</span>
              <br />
              University
            </h2>
            <p className="reveal reveal-delay-1 text-slate-400 text-lg leading-relaxed mb-6">
              JG University is sponsored by the ASIA Charitable Trust, which has
              been shaping education since 1965 — successfully managing 17
              colleges and 3 schools. Today, JGU stands as a UGC-approved
              institution designing programmes that evolve with future industry
              demands.
            </p>
            <p className="reveal reveal-delay-2 text-slate-400 leading-relaxed mb-8">
              Our pedagogy bridges the gap between classroom theory and
              real-world application. Students don&apos;t just earn a degree —
              they graduate equipped with industry-relevant skills, a global
              mindset, and the confidence to lead.
            </p>

            {/* Quote */}
            <blockquote className="reveal reveal-delay-3 glass-card rounded-xl p-6 border-l-2 border-gold-400 mb-8">
              <p className="text-slate-300 italic font-display text-lg leading-relaxed mb-3">
                &ldquo;Excellence is a matter of choice. If we choose to be excellent, we will be — for sure.&rdquo;
              </p>
              <footer className="text-gold-400 text-sm font-semibold">
                Dr. CA Achyut Dani, Director-General & Provost
              </footer>
            </blockquote>

            <a href="#programs" className="reveal reveal-delay-4 btn-primary inline-flex px-6 py-3 rounded-xl text-sm font-bold">
              View Programs →
            </a>
          </div>

          {/* Right — Visual cards */}
          <div className="reveal reveal-delay-2 grid grid-cols-2 gap-4">
            {[
              {
                title: "UGC Approved",
                desc: "Recognised by the University Grants Commission of India",
                icon: "🎓",
                accent: "from-gold-400/15",
              },
              {
                title: "Industry-Relevant",
                desc: "Curriculum designed with real-world industry partners",
                icon: "🏭",
                accent: "from-blue-500/15",
              },
              {
                title: "Global Outlook",
                desc: "Foreign university collaborations for student exchange",
                icon: "🌐",
                accent: "from-emerald-500/15",
              },
              {
                title: "NEP 2020 Compliant",
                desc: "Future-forward programmes aligned with national policy",
                icon: "📋",
                accent: "from-purple-500/15",
              },
            ].map((card) => (
              <div
                key={card.title}
                className={`glass-card rounded-2xl p-5 program-card bg-gradient-to-br ${card.accent} to-transparent`}
              >
                <div className="text-2xl mb-3">{card.icon}</div>
                <h3 className="text-white font-semibold text-sm mb-1.5">{card.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Leadership sub-section */}
        <div className="mt-20 pt-16 border-t border-gold-400/10">
          <div className="reveal flex items-center gap-3 mb-10">
            <div className="w-8 h-px bg-gold-400" />
            <span className="text-gold-400 text-xs font-bold tracking-[0.25em] uppercase">Our Leaders</span>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                name: "M.P. Chandran",
                title: "President, JG University",
                desc:
                  "30+ years in senior and board-level positions. Chairperson of the Education Task Force, Gujarat Chamber of Commerce, and Chairman of ASIA Charitable Trust.",
              },
              {
                name: "Dr. CA Achyut Dani",
                title: "Director-General & Provost",
                desc:
                  "21+ years in academics and industry. Holds a doctorate in management, fellow of ICAI, and recipient of the Bharat Jyoti Award (National).",
              },
            ].map((leader, i) => (
              <div
                key={leader.name}
                className={`reveal reveal-delay-${i + 1} glass-card rounded-2xl p-6 flex gap-5 program-card`}
              >
                <div className="flex-shrink-0 w-14 h-14 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-navy-950 font-display font-bold text-lg">
                  {leader.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-0.5">{leader.name}</h3>
                  <p className="text-gold-400 text-xs mb-2">{leader.title}</p>
                  <p className="text-slate-400 text-sm leading-relaxed">{leader.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
