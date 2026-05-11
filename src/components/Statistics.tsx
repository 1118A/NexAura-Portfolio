"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { CheckCircle2, Clock, Users, Zap } from "lucide-react";

function Counter({ end, suffix = "", duration = 2 }: { end: number, suffix?: string, duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);

  return <span>{count}{suffix}</span>;
}

export default function Statistics() {
  const stats = [
    { icon: <CheckCircle2 className="w-6 h-6" />, value: 150, suffix: "+", label: "Projects Completed" },
    { icon: <Clock className="w-6 h-6" />, value: 50000, suffix: "+", label: "Hours Saved" },
    { icon: <Zap className="w-6 h-6" />, value: 120, suffix: "k", label: "Leads Automated" },
    { icon: <Users className="w-6 h-6" />, value: 99, suffix: "%", label: "Client Satisfaction" },
  ];

  return (
    <section className="py-16 border-y border-white/5 bg-black/30">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x divide-white/5">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center px-4"
            >
              <div className="flex justify-center text-primary mb-3">
                {stat.icon}
              </div>
              <h3 className="text-4xl md:text-5xl font-bold text-white mb-2">
                <Counter end={stat.value} suffix={stat.suffix} />
              </h3>
              <p className="text-sm text-gray-400 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
