"use client";

import { motion } from "framer-motion";
import { useState, useRef } from "react";
import { 
  MessageSquare, MessageCircle, Users, PhoneCall, 
  Workflow, Settings, Calendar, HeadphonesIcon, 
  Sparkles, ArrowRight, CheckCircle2 
} from "lucide-react";

// Spotlight Hover Card Component
function SpotlightCard({ 
  children, 
  className = "", 
  colSpan = "" 
}: { 
  children: React.ReactNode; 
  className?: string; 
  colSpan?: string;
}) {
  const divRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isFocused, setIsFocused] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsFocused(true)}
      onMouseLeave={() => setIsFocused(false)}
      className={`relative rounded-3xl overflow-hidden border border-white/5 bg-white/[0.01] backdrop-blur-2xl transition-all duration-300 ${colSpan} ${className}`}
    >
      {/* Glow effect that follows the cursor */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300"
        style={{
          opacity: isFocused ? 1 : 0,
          background: `radial-gradient(400px circle at ${coords.x}px ${coords.y}px, rgba(255, 106, 0, 0.15), transparent 80%)`,
        }}
      />
      {/* Card Border Glow */}
      <div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-300 border border-primary/20"
        style={{
          opacity: isFocused ? 1 : 0,
          background: `radial-gradient(120px circle at ${coords.x}px ${coords.y}px, rgba(255, 106, 0, 0.4), transparent 80%)`,
        }}
      />
      {children}
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-24 relative overflow-hidden bg-background">
      {/* background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-widest mb-6"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Our Expertise</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight text-white"
          >
            Comprehensive <span className="text-gradient">AI Solutions</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-400 max-w-2xl mx-auto font-light leading-relaxed"
          >
            We architect end-to-end autonomous frameworks designed specifically to elevate your operations, multiply efficiency, and maximize profitability.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: AI Chatbots (Col Span 2) */}
          <SpotlightCard colSpan="md:col-span-2" className="flex flex-col md:flex-row p-8 gap-8 items-center min-h-[300px]">
            <div className="flex-1 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-white tracking-tight">AI Chatbots</h3>
              <p className="text-gray-400 text-sm leading-relaxed font-light">
                Intelligent conversational agents that handle complex customer inquiries 24/7, qualify warm leads, and dramatically boost conversion rates.
              </p>
              <a href="#contact" className="inline-flex items-center text-primary text-sm font-semibold group mt-4">
                Redesign your support
                <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
            
            {/* Visual preview */}
            <div className="flex-1 w-full bg-white/[0.02] border border-white/5 rounded-2xl p-4 space-y-3 max-w-sm">
              <div className="flex items-center gap-2 pb-2 border-b border-white/5">
                <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                <span className="text-[10px] text-gray-400 font-mono">CUSTOMER BOT</span>
              </div>
              <div className="space-y-2.5 text-xs">
                <div className="bg-white/5 rounded-lg p-2.5 max-w-[85%]">
                  <p className="text-gray-300">How do I integrate your AI CRM agent?</p>
                </div>
                <div className="bg-primary/10 border border-primary/10 rounded-lg p-2.5 max-w-[85%] ml-auto text-right">
                  <p className="text-white font-medium">It's a 1-click integration! Let me guide you.</p>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 2: WhatsApp Automation (Col Span 1) */}
          <SpotlightCard colSpan="md:col-span-1" className="p-8 flex flex-col justify-between min-h-[300px]">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-400 border border-green-500/20">
                <MessageCircle className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-white tracking-tight">WhatsApp Flow</h3>
              <p className="text-gray-400 text-sm leading-relaxed font-light">
                Reach prospects directly on the world's most active app with pre-programmed interactive funnels and support routing.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-white/5 flex justify-between items-center text-xs text-gray-500 font-mono">
              <span>98% OPEN RATE</span>
              <span className="text-green-400 font-bold">10x ROI</span>
            </div>
          </SpotlightCard>

          {/* Card 3: CRM Integration (Col Span 1) */}
          <SpotlightCard colSpan="md:col-span-1" className="p-8 flex flex-col justify-between min-h-[300px]">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-white tracking-tight">CRM Sync</h3>
              <p className="text-gray-400 text-sm leading-relaxed font-light">
                Seamlessly sync AI-captured data with HubSpot, Salesforce, or GoHighLevel with 100% data integrity.
              </p>
            </div>
            <div className="flex gap-2 flex-wrap mt-8">
              {["HubSpot", "Salesforce", "GHL"].map((tag) => (
                <span key={tag} className="text-[10px] px-2.5 py-1 bg-white/5 border border-white/5 rounded-full text-white font-mono">{tag}</span>
              ))}
            </div>
          </SpotlightCard>

          {/* Card 4: AI Voice Calling (Col Span 2) */}
          <SpotlightCard colSpan="md:col-span-2" className="flex flex-col md:flex-row p-8 gap-8 items-center min-h-[300px]">
            <div className="flex-1 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center text-primary border border-orange-500/20">
                <PhoneCall className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-white tracking-tight">AI Voice Calling</h3>
              <p className="text-gray-400 text-sm leading-relaxed font-light">
                Ultra-realistic, human-like voice agents that handle hundreds of inbound/outbound calls simultaneously, taking care of setting appointments or following up instantly.
              </p>
              <a href="#contact" className="inline-flex items-center text-primary text-sm font-semibold group mt-4">
                Listen to voice samples
                <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
            
            {/* Visual Waveform */}
            <div className="flex-1 w-full flex items-center justify-center h-32 relative bg-white/[0.01] rounded-2xl border border-white/5">
              <div className="flex items-center gap-1">
                {[20, 40, 60, 20, 80, 50, 90, 40, 70, 30, 50, 80, 20, 60].map((h, i) => (
                  <motion.div
                    key={i}
                    animate={{ height: [h/2, h, h/2] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.1 }}
                    className="w-1 bg-gradient-to-t from-primary to-orange-500 rounded-full"
                    style={{ height: `${h}px` }}
                  />
                ))}
              </div>
              <div className="absolute bottom-2 text-[9px] text-gray-500 font-mono uppercase">Live voice inference (0.12s latency)</div>
            </div>
          </SpotlightCard>

          {/* Card 5: Workflow Systems (Col Span 2) */}
          <SpotlightCard colSpan="md:col-span-2" className="flex flex-col md:flex-row p-8 gap-8 items-center min-h-[300px]">
            <div className="flex-1 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 border border-amber-500/20">
                <Workflow className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-white tracking-tight">Workflow Systems</h3>
              <p className="text-gray-400 text-sm leading-relaxed font-light">
                Automate complex, manual, and repetitive business logic end-to-end utilizing industry standard visual visualizers like Make.com and Zapier.
              </p>
            </div>
            <div className="flex-1 w-full grid grid-cols-2 gap-3 max-w-sm">
              {["Lead Ingest", "AI Categorize", "CRM Upload", "Auto Notify"].map((step, i) => (
                <div key={i} className="bg-white/5 border border-white/5 p-3 rounded-xl flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                  <span className="text-xs text-gray-300 font-medium">{step}</span>
                </div>
              ))}
            </div>
          </SpotlightCard>

          {/* Card 6: Lead Automation (Col Span 1) */}
          <SpotlightCard colSpan="md:col-span-1" className="p-8 flex flex-col justify-between min-h-[300px]">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-red-500/10 flex items-center justify-center text-red-400 border border-red-500/20">
                <Settings className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-white tracking-tight">Lead Capture</h3>
              <p className="text-gray-400 text-sm leading-relaxed font-light">
                Instant enrichment and custom qualification rules to route premium buyers directly to your closers.
              </p>
            </div>
            <div className="h-16 w-full flex items-end gap-1.5 pt-4">
              {[20, 45, 30, 65, 55, 80, 95].map((val, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${val}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.05 }}
                  className="flex-1 bg-white/5 border-t border-white/10 rounded-t group-hover:bg-primary/20 transition-colors"
                />
              ))}
            </div>
          </SpotlightCard>

          {/* Card 7: Appointment Automation (Col Span 1) */}
          <SpotlightCard colSpan="md:col-span-1" className="p-8 flex flex-col justify-between min-h-[300px]">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-sky-500/10 flex items-center justify-center text-sky-400 border border-sky-500/20">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-white tracking-tight">Smart Booking</h3>
              <p className="text-gray-400 text-sm leading-relaxed font-light">
                Intelligent agents that interact with clients to book, reschedule, and verify appointment times, directly modifying your calendar.
              </p>
            </div>
            <div className="text-xs text-gray-500 font-mono flex items-center gap-1.5 mt-8">
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
              Syncs with Google Calendar & Outlook
            </div>
          </SpotlightCard>

          {/* Card 8: AI Customer Support (Col Span 2) */}
          <SpotlightCard colSpan="md:col-span-2" className="flex flex-col md:flex-row p-8 gap-8 items-center min-h-[300px]">
            <div className="flex-1 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-pink-500/10 flex items-center justify-center text-pink-500 border border-pink-500/20">
                <HeadphonesIcon className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-white tracking-tight">Omnichannel AI Support</h3>
              <p className="text-gray-400 text-sm leading-relaxed font-light">
                Intelligent support systems responding instantly across Web Chat, Email, SMS, and Voice, resolving up to 80% of support load without any human intervention.
              </p>
            </div>
            <div className="flex-1 w-full bg-white/[0.01] border border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center max-w-sm text-center">
              <div className="text-4xl font-extrabold text-white tracking-tight">-80%</div>
              <div className="text-[10px] text-gray-400 tracking-wider uppercase font-semibold mt-1">Reduction in Ticket Queue</div>
            </div>
          </SpotlightCard>

        </div>
      </div>
    </section>
  );
}
