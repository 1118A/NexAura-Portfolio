"use client";

import { motion } from "framer-motion";
import { ArrowRight, Bot, Zap, Clock, TrendingUp, Sparkles, ChevronRight } from "lucide-react";

export default function Hero() {
  const trustBadges = [
    { icon: <Zap className="w-4 h-4 text-primary" />, text: "Fast Deployment" },
    { icon: <Clock className="w-4 h-4 text-primary" />, text: "24/7 Intelligent Support" },
    { icon: <Bot className="w-4 h-4 text-primary" />, text: "Tailored AI Agents" },
    { icon: <TrendingUp className="w-4 h-4 text-primary" />, text: "Guaranteed ROI" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 20 },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden bg-background">
      {/* Decorative Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Breathing Glowing Orbs Background */}
      <motion.div 
        animate={{ 
          scale: [1, 1.15, 0.95, 1],
          opacity: [0.3, 0.45, 0.25, 0.3],
          x: [0, 20, -10, 0],
          y: [0, -30, 20, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] left-[10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[140px] pointer-events-none" 
      />
      <motion.div 
        animate={{ 
          scale: [1, 0.9, 1.1, 1],
          opacity: [0.15, 0.25, 0.1, 0.15],
          x: [0, -30, 15, 0],
          y: [0, 20, -40, 0]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[10%] right-[10%] w-[600px] h-[600px] bg-orange-600/10 rounded-full blur-[160px] pointer-events-none" 
      />

      <div className="container mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-16 items-center relative z-10">
        
        {/* Left Content (Grid Column Span 7) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 max-w-3xl text-left"
        >
          {/* Tagline Badge */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-widest mb-8"
          >
            <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: "3s" }} />
            <span>AI Automation Agency</span>
          </motion.div>

          {/* Headline */}
          <motion.h1 
            variants={itemVariants}
            className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6 text-white"
          >
            Supercharge <br />
            Business with <br />
            <span className="text-gradient">Intelligent AI</span>
          </motion.h1>

          {/* Description */}
          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-400 mb-10 max-w-xl leading-relaxed font-light"
          >
            Scale your operations, automate complex workflows, and capture 10x more leads with tailored autonomous agents that run 24/7.
          </motion.p>

          {/* CTAs */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <a
              href="#contact"
              className="group relative bg-primary hover:bg-[#ff8533] text-white px-8 py-4.5 rounded-full font-bold flex items-center justify-center gap-2.5 transition-all duration-300 shadow-[0_0_30px_rgba(255,106,0,0.3)] hover:shadow-[0_0_40px_rgba(255,106,0,0.5)] overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Book Free Consultation
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </a>
            <a
              href="#services"
              className="group glass hover:bg-white/[0.06] text-white px-8 py-4.5 rounded-full font-bold flex items-center justify-center gap-1.5 transition-all duration-300 border border-white/10"
            >
              Explore Solutions
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform text-primary" />
            </a>
          </motion.div>

          {/* Trust Badges */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-2 gap-y-4 gap-x-8 pt-8 border-t border-white/5 max-w-lg"
          >
            {trustBadges.map((badge, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-sm text-gray-400">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white/[0.03] border border-white/5 flex items-center justify-center">
                  {badge.icon}
                </div>
                <span className="font-medium">{badge.text}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Visual (Grid Column Span 5) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          className="lg:col-span-5 relative w-full flex items-center justify-center"
        >
          <div className="absolute w-[120%] h-[120%] bg-gradient-to-tr from-primary/10 to-transparent rounded-full blur-3xl -z-10 pointer-events-none" />

          {/* Premium Card Glow / Bento feel */}
          <div className="relative w-full max-w-md">
            {/* Ambient shadow card */}
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary/20 to-orange-500/20 blur-xl opacity-70 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />

            {/* Main Dashboard Card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="glass relative w-full rounded-2xl p-6 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl z-10"
            >
              {/* Card Header */}
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-orange-500 flex items-center justify-center text-white shadow-[0_0_15px_rgba(255,106,0,0.3)]">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-sm tracking-wide">NexAura Agent</h3>
                    <p className="text-[10px] text-green-400 flex items-center gap-1 font-mono">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" />
                      ACTIVE RUNTIME
                    </p>
                  </div>
                </div>
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                  <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                  <div className="w-2.5 h-2.5 rounded-full bg-primary/60" />
                </div>
              </div>

              {/* Card Body */}
              <div className="space-y-5">
                {/* Stat Box */}
                <div className="bg-white/[0.02] rounded-xl p-4 border border-white/5 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-primary/5 to-transparent rounded-bl-full pointer-events-none" />
                  <p className="text-[11px] text-gray-500 uppercase tracking-widest mb-1">Tasks Automated</p>
                  <div className="flex items-end justify-between">
                    <h4 className="text-3xl font-bold text-white tracking-tight">14,208</h4>
                    <span className="text-xs text-green-400 bg-green-500/10 px-2 py-0.5 rounded-full flex items-center font-semibold">
                      <TrendingUp className="w-3 h-3 mr-1" /> +24%
                    </span>
                  </div>
                </div>

                {/* Progress bars representing active automations */}
                <div className="space-y-4 pt-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400">Database Syncing</span>
                    <span className="text-primary font-mono font-semibold">94%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{ width: "94%" }}
                      transition={{ duration: 1.8, delay: 0.5, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-primary to-orange-400 shadow-[0_0_10px_rgba(255,106,0,0.5)]"
                    />
                  </div>

                  <div className="flex justify-between items-center text-xs pt-1">
                    <span className="text-gray-400">NLP Inference Speed</span>
                    <span className="text-green-400 font-mono font-semibold">0.08s</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{ width: "88%" }}
                      transition={{ duration: 1.5, delay: 0.7, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-green-500 to-emerald-400"
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating Element */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-1/2 -translate-x-1/2 bottom-[-75px] glass rounded-2xl p-4.5 border border-white/10 shadow-[0_15px_30px_rgba(0,0,0,0.6)] backdrop-blur-2xl z-20 w-[90%] sm:w-max"
            >
              <div className="flex items-center gap-3.5 text-left">
                <div className="w-10 h-10 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 shrink-0 shadow-[0_0_15px_rgba(34,197,94,0.1)]">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-white tracking-wide">Lead Captured</p>
                  <p className="text-[11px] text-gray-500 font-mono">Just now via NexAura AI Voice</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
