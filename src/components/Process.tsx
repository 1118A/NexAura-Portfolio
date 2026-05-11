"use client";

import { motion } from "framer-motion";
import { PhoneCall, Search, Route, Code2, Rocket } from "lucide-react";

export default function Process() {
  const steps = [
    { icon: <PhoneCall />, title: "Discovery Call", desc: "We discuss your goals, bottlenecks, and current workflows." },
    { icon: <Search />, title: "Requirement Analysis", desc: "Deep dive into your systems to identify high-ROI automation opportunities." },
    { icon: <Route />, title: "Strategy Planning", desc: "We design a custom automation architecture and timeline." },
    { icon: <Code2 />, title: "Development", desc: "Building, training AI models, and integrating APIs." },
    { icon: <Rocket />, title: "Deployment", desc: "Launch, team training, and continuous optimization." },
  ];

  return (
    <section className="py-24 relative bg-black/50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Our <span className="text-gradient">Process</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            A streamlined 5-step methodology to take you from manual chaos to automated clarity.
          </motion.p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-white/10 -translate-y-1/2 -z-10" />
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative text-center group"
              >
                <div className="w-16 h-16 mx-auto rounded-full glass border border-white/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-xl relative z-10 bg-background">
                  {step.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{step.desc}</p>
                
                {/* Step Number Badge */}
                <div className="absolute top-0 right-1/2 translate-x-8 -translate-y-2 w-6 h-6 rounded-full bg-primary/20 text-primary text-xs font-bold flex items-center justify-center border border-primary/30">
                  {idx + 1}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
