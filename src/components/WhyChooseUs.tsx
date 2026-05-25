"use client";

import { motion } from "framer-motion";
import { useState, useRef } from "react";
import { Zap, DollarSign, PenTool, TrendingUp, HeartHandshake, Award } from "lucide-react";

function FeatureCard({ 
  icon, 
  title, 
  desc 
}: { 
  icon: React.ReactNode; 
  title: string; 
  desc: string;
}) {
  const divRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isFocused, setIsFocused] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsFocused(true)}
      onMouseLeave={() => setIsFocused(false)}
      className="relative rounded-2xl p-6 overflow-hidden border border-white/5 bg-white/[0.01] backdrop-blur-md transition-all duration-300 group"
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300"
        style={{
          opacity: isFocused ? 1 : 0,
          background: `radial-gradient(200px circle at ${coords.x}px ${coords.y}px, rgba(255, 106, 0, 0.1), transparent 80%)`,
        }}
      />
      <div className="flex items-center gap-4 mb-4 relative z-10">
        <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 group-hover:scale-105">
          {icon}
        </div>
        <h3 className="text-lg font-bold text-white tracking-tight">{title}</h3>
      </div>
      <p className="text-sm text-gray-400 leading-relaxed font-light relative z-10">
        {desc}
      </p>
    </div>
  );
}

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Zap className="w-5 h-5" />,
      title: "Rapid Deployment",
      desc: "Deploy customized, fully operational automation systems in days, not months. We scale at the speed of thought.",
    },
    {
      icon: <DollarSign className="w-5 h-5" />,
      title: "Unmatched ROI",
      desc: "We build workflows that directly lower operational costs, returning capital to your business immediately.",
    },
    {
      icon: <PenTool className="w-5 h-5" />,
      title: "Tailored Architecture",
      desc: "No cookie-cutter templates. Every single workflow, script, and prompt is custom-engineered for your systems.",
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: "Infinite Scalability",
      desc: "Infrastructure built to effortlessly handle a 10x spike in database load or customer inquiries.",
    },
    {
      icon: <HeartHandshake className="w-5 h-5" />,
      title: "Dedicated Experts",
      desc: "24/7 technical monitoring and continuous prompt engineering to keep your AI running at peak efficiency.",
    },
    {
      icon: <Award className="w-5 h-5" />,
      title: "Deep Tech Stack",
      desc: "Mastery of advanced LLMs, vector search, webhooks, and visual integration logic (Make/Zapier).",
    },
  ];

  return (
    <section id="why-us" className="py-28 relative overflow-hidden bg-background">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-l from-primary/5 to-transparent rounded-full blur-[140px] pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left Text */}
          <div className="lg:w-1/3 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary text-[10px] font-bold uppercase tracking-widest"
            >
              <span>The NexAura Edge</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight"
            >
              Why Choose <br />
              <span className="text-gradient">NexAura?</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 leading-relaxed font-light text-base"
            >
              We don't just write scripts or connect API endpoints. We analyze your core business inefficiencies to architect highly resilient, self-healing automated processes that yield compounding returns.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="pt-4"
            >
              <a 
                href="#contact"
                className="group inline-flex items-center justify-center px-7 py-3 rounded-full bg-white text-black text-sm font-semibold hover:bg-gray-100 transition-colors gap-2"
              >
                Schedule Architecture Call
                <Zap className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
              </a>
            </motion.div>
          </div>

          {/* Right Grid */}
          <div className="lg:w-2/3 grid sm:grid-cols-2 gap-6 w-full">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
              >
                <FeatureCard
                  icon={feature.icon}
                  title={feature.title}
                  desc={feature.desc}
                />
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
