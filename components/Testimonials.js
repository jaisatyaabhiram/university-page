"use client";
import { useState } from "react";

const testimonials = [
  {
    name: "Jigardan Gadhvi",
    role: "Celebrity Singer",
    program: "Alumni",
    quote:
      "The faculty members were more than just teachers — they served as mentors who supported and guided us at every step. JG instilled in me discipline and hard work that have proved invaluable in my career.",
    initial: "J",
    color: "from-gold-400 to-gold-600",
  },
  {
    name: "Yatendra Sinh Joddha",
    role: "Technical Lead, Tata Consultancy Services",
    program: "BCA",
    quote:
      "The BCA programme provided a strong foundation in IT, and the faculty's focus on best-in-class training gave me the opportunity to apply my knowledge in real-world scenarios.",
    initial: "Y",
    color: "from-blue-400 to-blue-600",
  },
  {
    name: "Krishna Soni",
    role: "Assistant Manager, ICICI Bank",
    program: "BBA",
    quote:
      "The University places a strong emphasis on personality development alongside academics, which helped me build a fulfilling profession in the banking sector.",
    initial: "K",
    color: "from-emerald-400 to-emerald-600",
  },
  {
    name: "Parth Rupareliya",
    role: "Art Director",
    program: "Alumni",
    quote:
      "JG helped me develop a strong foundation in my area of interest and equipped me with the skills and knowledge necessary to succeed in my professional life.",
    initial: "P",
    color: "from-purple-400 to-purple-600",
  },
  {
    name: "Stavan Doshi",
    role: "Owner, The Golden Time",
    program: "B.Com",
    quote:
      "JG's emphasis on entrepreneurship and innovation inspired me to pursue my dream of running my own business. The mentorship and resources were invaluable.",
    initial: "S",
    color: "from-orange-400 to-orange-600",
  },
  {
    name: "Disha Thaker",
    role: "Project Associate, Cognizant",
    program: "BCA",
    quote:
      "The emphasis on practical learning and my dedication to keeping up with the latest trends in computer science have been invaluable in my career at Cognizant.",
    initial: "D",
    color: "from-cyan-400 to-cyan-600",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section id="testimonials" className="relative py-28 bg-navy-900 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-gold-500/4 to-transparent rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="reveal inline-flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-gold-400" />
            <span className="text-gold-400 text-xs font-bold tracking-[0.25em] uppercase">Alumni Voices</span>
            <div className="w-8 h-px bg-gold-400" />
          </div>
          <h2 className="reveal font-display text-4xl lg:text-5xl font-bold text-white mb-4">
            Stories of{" "}
            <span className="italic text-gold-300">Transformation</span>
          </h2>
          <p className="reveal reveal-delay-1 text-slate-400 max-w-lg mx-auto">
            Hear from the JGU alumni who are now making waves across industries.
          </p>
        </div>

        {/* Featured testimonial */}
        <div className="reveal mb-8">
          <div className="glass-card rounded-2xl p-8 lg:p-12 max-w-4xl mx-auto relative overflow-hidden">
            <div className="absolute top-6 left-8 text-gold-400/20 font-display text-8xl font-bold leading-none select-none">
              &ldquo;
            </div>
            <div className="relative z-10">
              <p className="font-display text-xl lg:text-2xl text-slate-200 italic leading-relaxed mb-8">
                {testimonials[active].quote}
              </p>
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonials[active].color} flex items-center justify-center text-white font-display font-bold text-lg`}
                >
                  {testimonials[active].initial}
                </div>
                <div>
                  <div className="text-white font-semibold">{testimonials[active].name}</div>
                  <div className="text-slate-400 text-sm">{testimonials[active].role}</div>
                  <div className="text-gold-400 text-xs mt-0.5">
                    {testimonials[active].program} Graduate
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Avatar row selector */}
        <div className="flex justify-center gap-3 flex-wrap">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              onClick={() => setActive(i)}
              className={`flex flex-col items-center gap-2 transition-all duration-250 group ${
                active === i ? "scale-110" : "opacity-50 hover:opacity-80"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-display font-bold text-sm border-2 ${
                  active === i ? "border-gold-400" : "border-transparent"
                }`}
              >
                {t.initial}
              </div>
              <span
                className={`text-[10px] font-medium ${
                  active === i ? "text-gold-400" : "text-slate-500"
                }`}
              >
                {t.name.split(" ")[0]}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
