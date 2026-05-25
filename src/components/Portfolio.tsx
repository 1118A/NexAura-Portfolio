"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { ArrowRight, BarChart3, Clock, Users, Sparkles, Building2 } from "lucide-react";
import { useState, useRef } from "react";

// Parallax/Tilt card container
function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Transform coordinates to degrees of rotation
  const rotateX = useTransform(y, [-150, 150], [10, -10]);
  const rotateY = useTransform(x, [-150, 150], [-10, 10]);

  function handleMouseMove(event: React.MouseEvent) {
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Relative coordinates from center of card
    const mouseX = event.clientX - rect.left - width / 2;
    const mouseY = event.clientY - rect.top - height / 2;

    x.set(mouseX);
    y.set(mouseY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`glass rounded-[32px] overflow-hidden border border-white/5 bg-white/[0.01] backdrop-blur-2xl transition-all duration-300 ${className}`}
    >
      <div style={{ transform: "translateZ(30px)" }}>
        {children}
      </div>
    </motion.div>
  );
}

export default function Portfolio() {
  const cases = [
    {
      client: "Apex Real Estate",
      industry: "Real Estate",
      problem: "Missing over 40% of high-intent after-hours leads due to slow agent manual response times.",
      solution: "Architected a custom omnichannel AI Agent featuring real-time natural language query resolution and automated Calendar syncing.",
      metrics: [
        { icon: <Clock className="w-4 h-4" />, value: "24/7", label: "Availability" },
        { icon: <Users className="w-4 h-4" />, value: "+45%", label: "Conversion Rate" },
        { icon: <BarChart3 className="w-4 h-4" />, value: "3.4x", label: "Direct ROI" },
      ],
      image: "bg-gradient-to-br from-orange-600/30 via-black to-black"
    },
    {
      client: "MediCare Clinics",
      industry: "Healthcare Systems",
      problem: "Extremely high appointment no-show rates resulting in thousands of dollars in lost weekly revenue.",
      solution: "Deployed a dedicated AI Voice Assistant with ultra-realistic vocal cadences integrated with their central scheduling EMR databases.",
      metrics: [
        { icon: <Clock className="w-4 h-4" />, value: "40hrs", label: "Saved Weekly" },
        { icon: <Users className="w-4 h-4" />, value: "-60%", label: "No-Shows" },
        { icon: <BarChart3 className="w-4 h-4" />, value: "98%", label: "Inference Acc" },
      ],
      image: "bg-gradient-to-br from-amber-600/20 via-black to-black"
    }
  ];

  return (
    <section id="portfolio" className="py-28 relative bg-background">
      {/* Decorative Blur */}
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary text-[10px] font-bold uppercase tracking-widest">
              <Sparkles className="w-3 h-3" />
              <span>Case Studies</span>
            </div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white"
            >
              Proven <span className="text-gradient">Results</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-gray-400 max-w-xl font-light"
            >
              Real metrics, real systems, and exceptional growth stories built with automated execution.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 text-primary font-bold hover:text-[#ff8533] transition-colors text-sm uppercase tracking-wider"
            >
              View More Collaborations 
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>

        {/* Case Studies Cards */}
        <div className="grid lg:grid-cols-2 gap-10">
          {cases.map((study, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
            >
              <TiltCard className="group h-full flex flex-col">
                
                {/* Visual Header */}
                <div className={`h-56 w-full ${study.image} relative overflow-hidden flex flex-col justify-end p-8 border-b border-white/5`}>
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-opacity-20 transition-all duration-500" />
                  
                  {/* Industry tag */}
                  <span className="absolute top-6 left-6 bg-white/[0.04] backdrop-blur-md px-3.5 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase text-white border border-white/10 flex items-center gap-1.5">
                    <Building2 className="w-3 h-3 text-primary" />
                    {study.industry}
                  </span>

                  {/* Client title */}
                  <h3 className="text-3xl font-extrabold text-white tracking-tight relative z-10">
                    {study.client}
                  </h3>
                </div>

                {/* Content body */}
                <div className="p-8 flex-1 flex flex-col justify-between space-y-8">
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-orange-500/80">The Obstacle</h4>
                      <p className="text-gray-300 text-sm leading-relaxed font-light">{study.problem}</p>
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-green-400">Our Intervention</h4>
                      <p className="text-gray-300 text-sm leading-relaxed font-light">{study.solution}</p>
                    </div>
                  </div>

                  {/* Metrics grid */}
                  <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/5 bg-white/[0.01] rounded-2xl p-4">
                    {study.metrics.map((metric, i) => (
                      <div key={i} className="text-center space-y-1">
                        <div className="flex items-center justify-center text-primary/80 group-hover:text-primary transition-colors">
                          {metric.icon}
                        </div>
                        <div className="text-2xl font-black text-white tracking-tight">{metric.value}</div>
                        <div className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
