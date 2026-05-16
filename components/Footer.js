const footerLinks = {
  Programs: [
    "BBA & B.Com",
    "BCA & B.Tech",
    "MBA & MCA",
    "Ph.D Research",
    "Certificate Courses",
  ],
  University: ["About JGU", "Our Leaders", "Faculty", "Campus Life", "NEP 2020"],
  Admissions: ["How to Apply", "Fee Structure", "Scholarships", "Eligibility", "FAQs"],
  Connect: ["Contact Us", "Career Portal", "Alumni Network", "News & Events", "Gallery"],
};

export default function Footer() {
  return (
    <footer className="relative bg-[#020810] border-t border-gold-400/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        {/* Top row */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-10 mb-14">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-navy-950 font-display font-bold">
                JG
              </div>
              <div>
                <div className="font-display text-white font-semibold text-sm">JG University</div>
                <div className="text-gold-400/60 text-[10px] tracking-widest uppercase">
                  Est. 1965
                </div>
              </div>
            </div>
            <p className="text-slate-500 text-xs leading-relaxed mb-5">
              A UGC-approved, tech-driven university empowering students to
              explore beyond the pages of books and build world-ready careers.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {["in", "𝕏", "f", "▶"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-8 h-8 rounded-lg border border-gold-400/15 flex items-center justify-center text-slate-400 text-xs hover:border-gold-400/40 hover:text-gold-400 transition-all"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="text-white font-semibold text-xs uppercase tracking-widest mb-4">
                {group}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-slate-500 text-sm hover:text-gold-400 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gold-400/15 to-transparent mb-8" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-600 text-xs">
          <p>© 2026 JG University. All rights reserved. Sponsored by ASIA Charitable Trust.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
