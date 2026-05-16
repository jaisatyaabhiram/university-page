"use client";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 17, suffix: "+", label: "Colleges & Schools", sub: "Under ASIA Charitable Trust" },
  { value: 60, suffix: "+", label: "Years of Legacy", sub: "Since 1965" },
  { value: 50, suffix: "+", label: "Programs Offered", sub: "UG, PG, Ph.D & Certificates" },
  { value: 10, suffix: "k+", label: "Alumni Worldwide", sub: "Across industries & borders" },
];

function Counter({ value, suffix, start }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!start) return;
    let current = 0;
    const step = value / 50;
    const interval = setInterval(() => {
      current += step;
      if (current >= value) {
        setDisplay(value);
        clearInterval(interval);
      } else {
        setDisplay(Math.floor(current));
      }
    }, 28);
    return () => clearInterval(interval);
  }, [start, value]);
  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative bg-navy-900 border-y border-gold-400/8 py-16">
      {/* Subtle gradient line top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x divide-gold-400/10">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="flex flex-col items-center text-center px-6 reveal"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="stat-number text-4xl lg:text-5xl text-gold-400 mb-1">
                <Counter value={stat.value} suffix={stat.suffix} start={started} />
              </div>
              <div className="font-semibold text-white text-sm mb-1">{stat.label}</div>
              <div className="text-slate-500 text-xs">{stat.sub}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/30 to-transparent" />
    </section>
  );
}
