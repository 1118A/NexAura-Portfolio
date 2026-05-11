"use client";

import { motion } from "framer-motion";
import { Building2, Stethoscope, GraduationCap, Factory, ShoppingBag, Landmark, Briefcase, ShoppingCart } from "lucide-react";

export default function Industries() {
  const industries = [
    { icon: <Building2 className="w-8 h-8" />, name: "Real Estate", desc: "Automated property inquiries & viewing scheduling." },
    { icon: <Stethoscope className="w-8 h-8" />, name: "Healthcare", desc: "Patient onboarding & appointment reminders." },
    { icon: <GraduationCap className="w-8 h-8" />, name: "Education", desc: "Student enrollment & support chatbots." },
    { icon: <Factory className="w-8 h-8" />, name: "Manufacturing", desc: "Supply chain updates & vendor management." },
    { icon: <ShoppingBag className="w-8 h-8" />, name: "Retail", desc: "Inventory alerts & customer service AI." },
    { icon: <Landmark className="w-8 h-8" />, name: "Finance", desc: "Secure document collection & lead qualification." },
    { icon: <Briefcase className="w-8 h-8" />, name: "Agencies", desc: "Client onboarding & reporting automation." },
    { icon: <ShoppingCart className="w-8 h-8" />, name: "E-commerce", desc: "Abandoned cart recovery & order tracking." },
  ];

  return (
    <section id="industries" className="py-24 relative bg-black/50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Industries We <span className="text-gradient">Serve</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            Our AI automation systems are highly adaptable, bringing unprecedented efficiency to various sectors.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {industries.map((ind, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="glass p-6 rounded-2xl border border-white/5 text-center group hover:bg-primary/5 transition-all duration-300 cursor-pointer"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/5 text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                {ind.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{ind.name}</h3>
              <p className="text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 h-0 group-hover:h-auto">
                {ind.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
