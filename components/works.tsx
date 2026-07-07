"use client"

import type React from "react"

import { useState, useRef } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

const projects = [
  {
    title: "Alchemy",
    subtitle: "Intelligent AI Model Routing Gateway",
    role: "HackArena 2.0 — Grand Finale",
    description: "Intelligent AI model routing gateway — cut LLM API costs 50–80% via semantic caching and complexity-based routing.",
    longDescription:
      "An adaptive AI decision engine that intelligently routes each user query to the most suitable LLM based on task complexity and cost. It serves repeat queries instantly through a semantic cache built on FAISS and sentence-transformers, and uses complexity-based routing to send simple prompts to a lightweight local model (Ollama / Gemma 2B) while reserving premium models for genuinely hard tasks. The result: 50–80% lower LLM API costs, making production-grade LLM usage economically viable at MSME query volumes.",
    tags: ["Python", "FastAPI", "Ollama (Gemma 2B)", "FAISS", "sentence-transformers", "SQLite", "Typer"],
    image: "/abstract-memory-storage-visualization.jpg",
    year: "2026",
    href: "https://github.com/adwaitrane24-max/Alchemy",
  },
  {
    title: "Hisably",
    subtitle: "WhatsApp-Native GST Compliance Assistant",
    role: "Backend Developer · Kleos 4.0",
    description: "WhatsApp-native, voice-first GST compliance assistant automating invoice OCR and ITC recovery for Indian MSMEs.",
    longDescription:
      "A voice-first, Hindi-language AI assistant that automates GST compliance for Indian MSMEs directly inside WhatsApp. It handles invoice OCR with Google Vision, transcribes voice notes with Whisper, and performs tax reconciliation and Input Tax Credit (ITC) recovery — powered by Groq (Llama 3.1) for fast inference and Pinecone + Supabase for retrieval and storage. By meeting small traders where they already are, it eliminated manual CA dependency for routine GST filing.",
    tags: ["FastAPI", "React Native", "Groq (Llama 3.1)", "Google Vision", "Whisper", "Pinecone", "Supabase"],
    image: "/sound-wave-visualization-dark-theme.jpg",
    year: "2026",
    href: "https://github.com/adwaitrane24-max",
  },
  {
    title: "EvoTrade",
    subtitle: "Self-Evolving AI Trading Bot",
    role: "Backend Developer · HackArena 2.0 — Mumbai Zonals",
    description: "Self-evolving AI trading system — evolved 50 strategies across 5 generations, backtested in under 4 minutes per cycle.",
    longDescription:
      "A self-evolving algorithmic trading system that uses genetic programming (DEAP) to breed and mutate trading strategies across generations. Candidate strategies are backtested against historical market data with Backtrader, while the Claude API and LangChain reason about and refine the strategy logic. It evolved 50 strategies across 5 generations and backtested over 90 days of market data in under 4 minutes per cycle — with autonomous risk safeguards that removed the need for manual strategy tuning.",
    tags: ["Python", "FastAPI", "DEAP", "Backtrader", "Claude API", "LangChain", "React"],
    image: "/futuristic-data-dashboard-dark-minimal.jpg",
    year: "2026",
    href: "https://github.com/adwaitrane24-max/EvoTrade",
  },
  {
    title: "Neural Nexus",
    subtitle: "Real-Time Phishing & Deepfake Detection Extension",
    role: "Full-Stack Developer",
    description: "Browser extension for real-time phishing & deepfake detection, streaming sub-second alerts over WebSockets.",
    longDescription:
      "A Chrome / Edge browser extension that detects phishing and deepfake threats in real time. It flags phishing emails, malicious URLs, and deepfake audio (via the AASIST-L model) with sub-second in-page alerts, streamed live from a FastAPI model server over WebSockets and backed by MongoDB Atlas. The design goal was simple: protect users during browsing, not after the fact.",
    tags: ["Python", "FastAPI", "MongoDB Atlas", "WebSockets", "Chrome/Edge APIs", "AASIST-L"],
    image: "/abstract-neural-network-visualization-dark-theme.jpg",
    year: "2026",
    href: "https://github.com/adwaitrane24-max",
  },
  {
    title: "DevArena",
    subtitle: "Developer Event & QR Utility Platform",
    role: "Frontend Developer · LOC 8.0",
    description: "Event check-in and QR utility platform, replacing manual sign-in sheets with a single scan.",
    longDescription:
      "A web platform for developer-event check-ins and QR-based profile sharing. Built with React + Vite, qrcode.react and html5-qrcode, it replaced manual sign-in sheets with instant QR check-in and profile sharing — cutting per-attendee check-in time at dev events down to a single scan.",
    tags: ["React", "Vite", "qrcode.react", "html5-qrcode"],
    image: "/placeholder.jpg",
    year: "2026",
    href: "https://github.com/adwaitrane24-max",
  },
]

export function Works() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [activeProject, setActiveProject] = useState<number | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springX = useSpring(mouseX, { stiffness: 300, damping: 30 })
  const springY = useSpring(mouseY, { stiffness: 300, damping: 30 })

  const handleMouseMove = (e: React.MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect()
      mouseX.set(e.clientX - rect.left)
      mouseY.set(e.clientY - rect.top)
    }
  }

  return (
    <section id="works" className="relative py-32 px-8 md:px-12 md:py-24">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-24"
      >
        <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground mb-4">04 — SELECTED WORKS</p>
        <h2 className="font-sans text-3xl md:text-5xl font-light italic">The Distortion Gallery</h2>
      </motion.div>

      {/* Projects List */}
      <div ref={containerRef} onMouseMove={handleMouseMove} className="relative">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className="relative border-t border-white/10 py-8 md:py-12"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <button
              type="button"
              onClick={() => setActiveProject(index)}
              data-cursor-hover
              className="group flex w-full flex-col gap-2 text-left"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                {/* Year */}
                <span className="font-mono text-xs text-muted-foreground tracking-widest order-1 md:order-none">
                  {project.year}
                </span>

                {/* Title */}
                <motion.h3
                  className="font-sans text-4xl md:text-6xl lg:text-7xl font-light tracking-tight group-hover:text-white/70 transition-colors duration-300 flex-1"
                  animate={{
                    x: hoveredIndex === index ? 20 : 0,
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  {project.title}
                </motion.h3>

                {/* Tags */}
                <div className="flex gap-2 flex-wrap order-2 md:order-none">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] tracking-wider px-3 py-1 border border-white/20 rounded-full text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Description reveal */}
              <motion.p
                className="max-w-2xl font-sans text-sm md:text-base text-muted-foreground md:pl-16"
                initial={{ opacity: 0, height: 0 }}
                animate={{
                  opacity: hoveredIndex === index ? 1 : 0,
                  height: hoveredIndex === index ? "auto" : 0,
                }}
                transition={{ duration: 0.3 }}
              >
                {project.description}
              </motion.p>
            </button>
          </motion.div>
        ))}

        {/* Floating Image */}
        <motion.div
          className="absolute pointer-events-none z-50 w-64 h-40 md:w-80 md:h-48 overflow-hidden rounded-lg"
          style={{
            x: springX,
            y: springY,
            translateX: "-50%",
            translateY: "-115%",
          }}
          animate={{
            opacity: hoveredIndex !== null ? 1 : 0,
            scale: hoveredIndex !== null ? 1 : 0.8,
          }}
          transition={{ duration: 0.2 }}
        >
          {hoveredIndex !== null && (
            <motion.img
              src={projects[hoveredIndex].image}
              alt={projects[hoveredIndex].title}
              className="w-full h-full object-cover"
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.4 }}
              style={{
                filter: "grayscale(50%) contrast(1.1)",
              }}
            />
          )}
          {/* Glitch overlay */}
          <div className="absolute inset-0 bg-[#2563eb]/10 mix-blend-overlay" />
        </motion.div>
      </div>

      {/* Bottom Border */}
      <div className="border-t border-white/10" />

      {/* Project Detail Modal */}
      <Dialog open={activeProject !== null} onOpenChange={(open) => !open && setActiveProject(null)}>
        <DialogContent className="bg-[#0a0a0a] border-white/10 sm:max-w-xl max-h-[90vh] overflow-y-auto">
          {activeProject !== null && (
            <>
              <div className="w-full h-40 md:h-56 overflow-hidden rounded-lg -mt-2">
                <img
                  src={projects[activeProject].image || "/placeholder.svg"}
                  alt={projects[activeProject].title}
                  className="w-full h-full object-cover"
                  style={{ filter: "grayscale(50%) contrast(1.1)" }}
                />
              </div>

              <DialogHeader>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-muted-foreground tracking-widest">
                    {projects[activeProject].year}
                  </span>
                  <span className="font-mono text-[10px] text-accent tracking-widest text-right">
                    {projects[activeProject].role}
                  </span>
                </div>
                <DialogTitle className="font-sans text-3xl md:text-4xl font-light tracking-tight text-white">
                  {projects[activeProject].title}
                </DialogTitle>
                <p className="font-sans text-sm md:text-base italic text-white/70">
                  {projects[activeProject].subtitle}
                </p>
                <DialogDescription className="font-sans text-sm md:text-base text-muted-foreground leading-relaxed pt-2">
                  {projects[activeProject].longDescription}
                </DialogDescription>
              </DialogHeader>

              <div className="flex gap-2 flex-wrap">
                {projects[activeProject].tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] tracking-wider px-3 py-1 border border-white/20 rounded-full text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <DialogFooter>
                <a
                  href={projects[activeProject].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-hover
                  className="group flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 border border-white/20 rounded-full font-mono text-xs tracking-widest uppercase bg-transparent hover:bg-white hover:text-black transition-colors duration-300"
                >
                  View on GitHub
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                </a>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
