"use client";

import { motion } from "framer-motion";
import { Target, Lightbulb, Shield, CheckCircle2 } from "lucide-react";

export default function About() {
  const milestones = [
    { year: "2023", title: "Agency Founded", desc: "Started with a vision to democratize AI." },
    { year: "2024", title: "100+ Clients", desc: "Helped over 100 businesses automate workflows." },
    { year: "2025", title: "Global Reach", desc: "Expanded services to international markets." },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            About <span className="text-gradient">NexAura</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            We don't just build chatbots; we architect intelligent automation systems that become the digital backbone of your business.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Mission & Vision */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="glass p-8 rounded-2xl border border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -z-10 group-hover:bg-primary/20 transition-colors duration-500" />
              <Target className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-2xl font-semibold mb-3">Our Mission</h3>
              <p className="text-gray-400 leading-relaxed">
                To empower businesses of all sizes with enterprise-grade AI automation, turning complex workflows into seamless, autonomous processes that drive growth and reduce overhead.
              </p>
            </div>

            <div className="glass p-8 rounded-2xl border border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -z-10 group-hover:bg-primary/20 transition-colors duration-500" />
              <Lightbulb className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-2xl font-semibold mb-3">Our Vision</h3>
              <p className="text-gray-400 leading-relaxed">
                To be the catalyst for the next industrial revolution, where human creativity is amplified by artificial intelligence, creating a future of unparalleled efficiency.
              </p>
            </div>
          </motion.div>

          {/* Right: Timeline & Image Placeholder */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glass rounded-3xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <Shield className="w-6 h-6 text-primary" />
                Our Journey
              </h3>
              
              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/20 before:to-transparent">
                {milestones.map((milestone, idx) => (
                  <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-primary text-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_10px_rgba(255,106,0,0.5)] z-10">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-white/5 bg-white/5 backdrop-blur-sm group-hover:border-primary/50 transition-colors">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-bold text-white">{milestone.title}</h4>
                        <span className="text-sm font-medium text-primary">{milestone.year}</span>
                      </div>
                      <p className="text-sm text-gray-400">{milestone.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
