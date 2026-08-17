"use client";

import { useEffect, useState, useRef } from "react";
import { stats } from "@/lib/data";

export default function StatsCounter() {
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-gradient-to-r from-brand-dark via-slate-900 to-brand-dark text-white py-12 border-y border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, idx) => (
            <CounterItem key={idx} stat={stat} animate={hasAnimated} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CounterItem({
  stat,
  animate,
}: {
  stat: { value: number; suffix: string; label: string };
  animate: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!animate) return;

    let start = 0;
    const end = stat.value;
    const duration = 1500;
    const steps = 40;
    const increment = end / steps;
    const stepTime = duration / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [animate, stat.value]);

  return (
    <div className="space-y-1">
      <div className="text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-white">
        {count.toLocaleString("fr-FR")}
        <span className="text-brand-red">{stat.suffix}</span>
      </div>
      <div className="text-xs sm:text-sm font-semibold text-slate-300 uppercase tracking-wider">
        {stat.label}
      </div>
    </div>
  );
}
