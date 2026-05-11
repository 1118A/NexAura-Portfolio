"use client";

import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Clock, Users } from "lucide-react";

export default function Portfolio() {
  const cases = [
    {
      client: "Apex Real Estate",
      industry: "Real Estate",
      problem: "Missing 40% of after-hours leads due to slow response times.",
      solution: "Implemented an omnichannel AI Agent for instant WhatsApp/Web replies and auto-booking in Calendly.",
      metrics: [
        { icon: <Clock className="w-4 h-4" />, value: "24/7", label: "Response Time" },
        { icon: <Users className="w-4 h-4" />, value: "+45%", label: "Lead Conversion" },
        { icon: <BarChart3 className="w-4 h-4" />, value: "3x", label: "ROI" },
      ],
      image: "bg-gradient-to-br from-blue-900 to-black"
    },
    {
      client: "MediCare Clinics",
      industry: "Healthcare",
      problem: "High no-show rates and staff overwhelmed with basic booking calls.",
      solution: "Deployed an AI Voice Assistant for inbound/outbound calls integrated directly with their EMR system.",
      metrics: [
        { icon: <Clock className="w-4 h-4" />, value: "40hrs", label: "Saved/Week" },
        { icon: <Users className="w-4 h-4" />, value: "-60%", label: "No-shows" },
        { icon: <BarChart3 className="w-4 h-4" />, value: "98%", label: "Accuracy" },
      ],
      image: "bg-gradient-to-br from-teal-900 to-black"
    }
  ];

  return (
    <section id="portfolio" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-4"
            >
              Proven <span className="text-gradient">Results</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 max-w-xl"
            >
              Explore how we've transformed businesses with custom AI automation solutions.
            </motion.p>
          </div>
          <motion.a
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            href="#contact"
            className="text-primary font-semibold flex items-center gap-2 hover:underline"
          >
            View All Case Studies <ArrowRight className="w-5 h-5" />
          </motion.a>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {cases.map((study, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="glass rounded-3xl overflow-hidden border border-white/10 group"
            >
              {/* Image Placeholder */}
              <div className={`h-48 w-full ${study.image} relative overflow-hidden flex items-center justify-center`}>
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                <h3 className="text-2xl font-bold text-white/90 z-10">{study.client}</h3>
                <span className="absolute top-4 right-4 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold border border-white/20">
                  {study.industry}
                </span>
              </div>

              <div className="p-8">
                <div className="mb-6 space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold text-red-400 mb-1">The Problem</h4>
                    <p className="text-gray-300 text-sm leading-relaxed">{study.problem}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-green-400 mb-1">Our Solution</h4>
                    <p className="text-gray-300 text-sm leading-relaxed">{study.solution}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
                  {study.metrics.map((metric, i) => (
                    <div key={i} className="text-center">
                      <div className="flex items-center justify-center text-primary mb-1">
                        {metric.icon}
                      </div>
                      <div className="text-xl font-bold text-white mb-1">{metric.value}</div>
                      <div className="text-xs text-gray-500">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
