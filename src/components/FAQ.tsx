"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "What is AI Automation?",
      a: "AI Automation involves using artificial intelligence to handle repetitive business tasks, from answering customer queries to qualifying leads and managing data entry, operating 24/7 without human intervention."
    },
    {
      q: "How long does it take to deploy a custom AI solution?",
      a: "Depending on complexity, we typically deploy a fully functional AI system within 2 to 4 weeks. This includes requirement gathering, building, testing, and team onboarding."
    },
    {
      q: "Do I need technical knowledge to use your systems?",
      a: "Not at all. We build our solutions to be plug-and-play. We integrate them directly into your existing tools (Slack, Teams, CRM, Email) so you manage everything from familiar interfaces."
    },
    {
      q: "Is my business data secure?",
      a: "Yes. We strictly adhere to data privacy standards (GDPR, HIPAA where applicable). We use enterprise-grade APIs where your data is NOT used to train public models."
    },
    {
      q: "What happens if the AI encounters a question it can't answer?",
      a: "We design 'human-in-the-loop' fallbacks. If the AI is unsure, it gracefully escalates the conversation to a human agent, providing them with the full context of the chat."
    }
  ];

  return (
    <section className="py-24 relative bg-black/50">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Frequently Asked <span className="text-gradient">Questions</span>
          </motion.h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass border border-white/10 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="text-lg font-semibold text-white">{faq.q}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-primary transition-transform duration-300 ${openIndex === idx ? "rotate-180" : ""}`} 
                />
              </button>
              
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-gray-400 leading-relaxed border-t border-white/5 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
