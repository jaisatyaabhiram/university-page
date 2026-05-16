"use client";

export default function CTA() {
  return (
    <section id="contact" className="relative py-28 bg-navy-900 overflow-hidden">
      {/* Large glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[800px] h-[400px] bg-gradient-radial from-gold-500/10 via-gold-500/3 to-transparent rounded-full" />
      </div>

      <div className="max-w-5xl mx-auto px-5 lg:px-10">
        <div className="text-center mb-14">
          <div className="reveal inline-flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-gold-400" />
            <span className="text-gold-400 text-xs font-bold tracking-[0.25em] uppercase">
              Take the First Step
            </span>
            <div className="w-8 h-px bg-gold-400" />
          </div>
          <h2 className="reveal font-display text-4xl lg:text-6xl font-bold text-white mb-5 leading-tight">
            Begin Your Journey at{" "}
            <span className="shimmer-text">JG University</span>
          </h2>
          <p className="reveal reveal-delay-1 text-slate-400 text-lg max-w-xl mx-auto">
            Admissions are open for 2026–27. Fill in your details and our team
            will get in touch with all the information you need.
          </p>
        </div>

        {/* Form card */}
        <div className="reveal reveal-delay-2 glass-card rounded-3xl p-8 lg:p-12 gold-glow">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="grid sm:grid-cols-2 gap-5"
          >
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Your full name"
                className="bg-navy-950/60 border border-gold-400/15 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-gold-400/40 transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider">
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="+91 00000 00000"
                className="bg-navy-950/60 border border-gold-400/15 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-gold-400/40 transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider">
                Email Address
              </label>
              <input
                type="email"
                placeholder="you@email.com"
                className="bg-navy-950/60 border border-gold-400/15 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-gold-400/40 transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider">
                Program of Interest
              </label>
              <select className="bg-navy-950/60 border border-gold-400/15 rounded-xl px-4 py-3 text-slate-300 text-sm focus:outline-none focus:border-gold-400/40 transition-colors">
                <option value="" className="bg-navy-900">Select a programme</option>
                <option value="bba" className="bg-navy-900">BBA / BBA (Hons)</option>
                <option value="bcom" className="bg-navy-900">B.Com / B.Com (Hons)</option>
                <option value="bca" className="bg-navy-900">BCA / BCA (Hons)</option>
                <option value="btech" className="bg-navy-900">B.Tech</option>
                <option value="mba" className="bg-navy-900">MBA</option>
                <option value="mca" className="bg-navy-900">MCA</option>
                <option value="phd" className="bg-navy-900">Ph.D</option>
                <option value="certificate" className="bg-navy-900">Certificate Course</option>
              </select>
            </div>
            <div className="sm:col-span-2 flex flex-col gap-1.5">
              <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider">
                Message (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="Any specific questions or requirements?"
                className="bg-navy-950/60 border border-gold-400/15 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-gold-400/40 transition-colors resize-none"
              />
            </div>
            <div className="sm:col-span-2 flex flex-col sm:flex-row items-center gap-4">
              <button
                type="submit"
                className="btn-primary w-full sm:w-auto px-10 py-3.5 rounded-xl text-base font-bold"
              >
                Submit Application →
              </button>
              <p className="text-slate-500 text-xs">
                We respect your privacy. No spam, ever.
              </p>
            </div>
          </form>
        </div>

        {/* Contact info */}
        <div className="reveal mt-10 flex flex-wrap justify-center gap-8">
          {[
            { icon: "📍", label: "Ahmedabad, Gujarat, India" },
            { icon: "📞", label: "Call for Admissions" },
            { icon: "✉️", label: "admissions@jguni.in" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2 text-slate-400 text-sm">
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
