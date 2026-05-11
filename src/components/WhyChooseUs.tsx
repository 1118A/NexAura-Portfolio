"use client";

import { motion } from "framer-motion";
import { Zap, DollarSign, PenTool, TrendingUp, HeartHandshake, Award } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Fast Implementation",
      desc: "Deploy custom automation systems in days, not months. We respect your time.",
    },
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: "Affordable Solutions",
      desc: "Enterprise-grade AI systems at pricing structures designed for scaling businesses.",
    },
    {
      icon: <PenTool className="w-6 h-6" />,
      title: "Custom Automation",
      desc: "No cookie-cutter templates. Every system is built uniquely for your specific workflows.",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Scalable Systems",
      desc: "Infrastructure that grows with you, handling 10x volume without breaking a sweat.",
    },
    {
      icon: <HeartHandshake className="w-6 h-6" />,
      title: "Dedicated Support",
      desc: "24/7 technical support and continuous optimization to keep your systems running perfectly.",
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Industry Expertise",
      desc: "Deep understanding of multiple industries, allowing us to build highly relevant solutions.",
    },
  ];

  return (
    <section id="why-us" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent -z-10" />
      
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left Text */}
          <div className="lg:w-1/3">
            <motion.h2 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Why Choose <br />
              <span className="text-gradient">NexAura?</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 mb-8 leading-relaxed"
            >
              We don't just sell software; we deliver results. Our approach combines cutting-edge AI technology with deep business acumen to create systems that actually move the needle for your bottom line.
            </motion.p>
            <motion.a 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition-colors"
            >
              Let's Talk
            </motion.a>
          </div>

          {/* Right Grid */}
          <div className="lg:w-2/3 grid sm:grid-cols-2 gap-6">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass p-6 rounded-2xl border border-white/5 hover:border-primary/30 transition-colors group"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white">{feature.title}</h3>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
