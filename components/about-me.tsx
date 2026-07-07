"use client"

import { motion } from "framer-motion"

const facts = [
  { label: "EDUCATION", value: "B-Tech CSE, Sardar Patel Institute of Technology, Mumbai" },
  { label: "FOCUS", value: "Agentic Automation & Fintech" },
  { label: "TRACK RECORD", value: "1× National Hackathon Winner · 2× Finalist" },
  { label: "ROLE", value: "Marketing Head, SPark — Editorial Committee, SPIT" },
]

export function AboutMe() {
  return (
    <section id="about-me" className="relative py-32 px-8 md:px-12 md:py-24">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-16"
      >
        <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground mb-4">05 — ABOUT ME</p>
        <h2 className="font-sans text-3xl md:text-5xl font-light italic">The Person Behind the Systems</h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
        {/* Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="space-y-6"
        >
          <p className="font-sans text-lg md:text-2xl font-light leading-relaxed text-white/90">
            I'm a third-year Computer Science Engineering student at{" "}
            <span className="italic">Sardar Patel Institute of Technology</span>, Mumbai, working at the intersection of{" "}
            <span className="italic">Agentic Automation</span> and <span className="italic">Fintech</span>.
          </p>
          <p className="font-sans text-base md:text-lg font-light leading-relaxed text-muted-foreground">
            Over the last six months I've shipped production-grade AI systems end-to-end across 3+ national hackathons —
            from self-evolving trading agents (EvoTrade) to cost-optimized LLM routing gateways (Alchemy) and voice-first
            GST compliance tools for MSMEs (Hisably).
          </p>
          <p className="font-sans text-base md:text-lg font-light leading-relaxed text-muted-foreground">
            I'm comfortable owning the full stack: FastAPI / Python backends, agentic pipelines with LangChain / LangGraph
            and the Claude API, and React / React Native frontends. What drives me is a genuine interest in how AI agents
            can automate real financial and compliance workflows for India's SME ecosystem.
          </p>

          <div className="pt-2">
            <a
              href="/Adwait-Rane-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 rounded-full font-mono text-xs tracking-widest uppercase hover:bg-white hover:text-black transition-colors duration-300"
            >
              Download Résumé
            </a>
          </div>
        </motion.div>

        {/* Facts */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col"
        >
          {facts.map((fact, index) => (
            <motion.div
              key={fact.label}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="border-t border-white/10 py-6 first:border-t-0 md:first:border-t"
            >
              <p className="font-mono text-[10px] tracking-[0.3em] text-accent mb-2">{fact.label}</p>
              <p className="font-sans text-lg md:text-xl font-light text-white/90">{fact.value}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
