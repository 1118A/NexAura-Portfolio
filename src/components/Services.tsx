"use client";

import { motion } from "framer-motion";
import { MessageSquare, MessageCircle, Users, PhoneCall, Workflow, Calendar, HeadphonesIcon, Settings } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: "AI Chatbots",
      desc: "Intelligent conversational agents that handle customer inquiries 24/7, qualify leads, and boost engagement.",
    },
    {
      icon: <MessageCircle className="w-8 h-8" />,
      title: "WhatsApp Automation",
      desc: "Automated WhatsApp marketing and support flows to reach customers where they are most active.",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "CRM Integration",
      desc: "Seamless synchronization between your AI tools and CRM systems (HubSpot, Salesforce, GoHighLevel).",
    },
    {
      icon: <PhoneCall className="w-8 h-8" />,
      title: "AI Voice Calling",
      desc: "Human-like AI voice agents for outbound cold calling, appointment setting, and inbound customer support.",
    },
    {
      icon: <Workflow className="w-8 h-8" />,
      title: "Workflow Systems",
      desc: "End-to-end automation of repetitive business processes using Make.com and Zapier.",
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: "Lead Automation",
      desc: "Automated lead capture, nurturing, and routing systems to maximize conversion rates.",
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Appointment Automation",
      desc: "Smart booking systems that automatically schedule, reschedule, and send reminders to clients.",
    },
    {
      icon: <HeadphonesIcon className="w-8 h-8" />,
      title: "AI Customer Support",
      desc: "Omnichannel AI support desks that resolve up to 80% of tickets without human intervention.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="services" className="py-24 relative bg-black/50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-semibold mb-4"
          >
            Our Expertise
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Comprehensive <span className="text-gradient">AI Solutions</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            We provide end-to-end automation services tailored to your specific business needs, ensuring maximum ROI and operational efficiency.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              variants={itemVariants}
              className="glass p-6 rounded-2xl border border-white/5 hover:border-primary/50 transition-all duration-300 group hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(255,106,0,0.1)]"
            >
              <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">{service.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {service.desc}
              </p>
              <a href="#contact" className="inline-flex items-center text-primary text-sm font-semibold group-hover:underline">
                Learn More 
                <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
