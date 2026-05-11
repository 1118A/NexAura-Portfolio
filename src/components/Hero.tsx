"use client";

import { motion } from "framer-motion";
import { ArrowRight, Bot, Zap, Clock, TrendingUp } from "lucide-react";

export default function Hero() {
  const trustBadges = [
    { icon: <Zap className="w-4 h-4 text-primary" />, text: "Fast Deployment" },
    { icon: <Clock className="w-4 h-4 text-primary" />, text: "24/7 Support" },
    { icon: <Bot className="w-4 h-4 text-primary" />, text: "Custom Solutions" },
    { icon: <TrendingUp className="w-4 h-4 text-primary" />, text: "ROI Focused" },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px] -z-10" />

      <div className="container mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            AI Automation Agency
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Transform Your Business With <br />
            <span className="text-gradient">AI Automation</span>
          </h1>

          <p className="text-lg text-gray-400 mb-8 max-w-xl leading-relaxed">
            Scale operations, reduce costs, and 10x your team's productivity with custom AI agents, workflow automation, and intelligent lead management systems.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a
              href="#contact"
              className="bg-primary hover:bg-[#ff8533] text-white px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_0_20px_rgba(255,106,0,0.4)] hover:shadow-[0_0_30px_rgba(255,106,0,0.6)]"
            >
              Book Free Consultation
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#services"
              className="glass hover:bg-white/5 text-white px-8 py-4 rounded-full font-semibold flex items-center justify-center transition-colors"
            >
              View Services
            </a>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {trustBadges.map((badge, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + idx * 0.1 }}
                className="flex items-center gap-2 text-sm text-gray-300"
              >
                {badge.icon}
                <span>{badge.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Visual (Animated Dashboard Mockup) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative lg:h-[600px] w-full flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-3xl blur-3xl" />

          {/* Dashboard Container Wrapper */}
          <div className="relative w-full max-w-md z-10">
            {/* Main Dashboard Card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="glass w-full rounded-2xl p-6 border border-white/10 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                    <Bot className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">NexAura Core</h3>
                    <p className="text-xs text-green-400">System Online</p>
                  </div>
                </div>
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                </div>
              </div>

              <div className="space-y-4">
                {/* Stat Card */}
                <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                  <p className="text-sm text-gray-400 mb-1">Tasks Automated</p>
                  <div className="flex items-end justify-between">
                    <h4 className="text-3xl font-bold text-white">14,208</h4>
                    <span className="text-sm text-green-400 flex items-center">
                      <TrendingUp className="w-3 h-3 mr-1" /> +24%
                    </span>
                  </div>
                </div>

                {/* Activity lines */}
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <Zap className="w-4 h-4 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: "0%" }}
                            animate={{ width: `${Math.random() * 60 + 30}%` }}
                            transition={{ duration: 1.5, delay: i * 0.2 }}
                            className="h-full bg-gradient-to-r from-primary to-orange-400"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Floating Element */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-1/2 -translate-x-1/2 bottom-[-80px] glass rounded-xl p-4 border border-white/10 shadow-xl z-20 w-max"
            >
              <div className="flex items-center gap-3 text-left">
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Lead Captured</p>
                  <p className="text-xs text-gray-400">Just now via AI Agent</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
