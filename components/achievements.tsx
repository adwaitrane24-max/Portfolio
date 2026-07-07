"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { FileText, ArrowUpRight } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"

const achievements = [
  {
    title: "1st Runner Up — Mozilla.ai Track",
    event: "HackArena 2.0 · National Level Hackathon, Delhi",
    date: "27–28 June 2026",
    certificate: "/certificates/mozilla-ai-hackarena.jpeg",
  },
  {
    title: "Ranked in Top 10 — Mumbai Zonals",
    event: "HackArena 2.0",
    date: "9 May 2026",
    certificate: "/certificates/hackarena-top10-zonals.pdf",
  },
  {
    title: "Finalist",
    event: "Kleos 4.0, Mumbai",
    date: "19–20 June 2026",
    certificate: "/certificates/kleos-4.jpeg",
  },
  {
    title: "Finalist",
    event: "LOC 8.0, Mumbai",
    date: "21–22 Feb 2026",
    certificate: "/certificates/loc-8.jpeg",
  },
  {
    title: "Selected — College Level",
    event: "Smart India Hackathon (SIH) 2026",
    date: "Aug – Sept 2026",
    certificate: null,
  },
]

export function Achievements() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const active = activeIndex !== null ? achievements[activeIndex] : null
  const isPdf = active?.certificate?.toLowerCase().endsWith(".pdf")

  return (
    <section id="achievements" className="relative py-32 px-8 md:px-12 md:py-24">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-16"
      >
        <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground mb-4">06 — ACHIEVEMENTS</p>
        <h2 className="font-sans text-3xl md:text-5xl font-light italic">Milestones & Recognition</h2>
      </motion.div>

      {/* List */}
      <div className="relative">
        {achievements.map((item, index) => {
          const Wrapper = item.certificate ? "button" : "div"
          const wrapperProps = item.certificate
            ? {
                type: "button" as const,
                onClick: () => setActiveIndex(index),
                "data-cursor-hover": true,
              }
            : {}

          return (
            <motion.div
              key={`${item.title}-${item.event}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className="group border-t border-white/10 last:border-b"
            >
              <Wrapper
                {...wrapperProps}
                className={`flex w-full text-left flex-col md:flex-row md:items-center justify-between gap-3 py-8 md:py-10 ${
                  item.certificate ? "cursor-pointer" : ""
                }`}
              >
                <div className="flex items-baseline gap-4 md:gap-6">
                  <span className="font-mono text-xs text-accent tracking-widest">0{index + 1}</span>
                  <div>
                    <h3 className="font-sans text-2xl md:text-4xl font-light tracking-tight group-hover:text-white/70 transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="font-sans text-sm md:text-base text-muted-foreground mt-1">{item.event}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 md:pl-6">
                  {item.certificate && (
                    <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-widest uppercase text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <FileText className="w-3.5 h-3.5" />
                      View Certificate
                    </span>
                  )}
                  <span className="font-mono text-xs text-muted-foreground tracking-widest whitespace-nowrap">
                    {item.date}
                  </span>
                </div>
              </Wrapper>
            </motion.div>
          )
        })}
      </div>

      {/* Certificate Viewer Modal */}
      <Dialog open={activeIndex !== null} onOpenChange={(open) => !open && setActiveIndex(null)}>
        <DialogContent className="bg-[#0a0a0a] border-white/10 sm:max-w-3xl max-h-[92vh] overflow-y-auto">
          {active && (
            <>
              <DialogHeader>
                <span className="font-mono text-xs text-muted-foreground tracking-widest">{active.date}</span>
                <DialogTitle className="font-sans text-2xl md:text-3xl font-light tracking-tight text-white">
                  {active.title}
                </DialogTitle>
                <DialogDescription className="font-sans text-sm text-muted-foreground">
                  {active.event}
                </DialogDescription>
              </DialogHeader>

              {/* Certificate render */}
              <div className="w-full overflow-hidden rounded-lg border border-white/10 bg-black">
                {isPdf ? (
                  <iframe
                    src={`${active.certificate}#toolbar=0&view=FitH`}
                    title={active.title}
                    className="w-full h-[60vh]"
                  />
                ) : (
                  <img
                    src={active.certificate || "/placeholder.svg"}
                    alt={`${active.title} certificate`}
                    className="w-full h-auto object-contain"
                  />
                )}
              </div>

              <div className="flex justify-end">
                <a
                  href={active.certificate || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-hover
                  className="group flex items-center gap-2 px-5 py-2.5 border border-white/20 rounded-full font-mono text-[10px] tracking-widest uppercase hover:bg-white hover:text-black transition-colors duration-300"
                >
                  Open Full Size
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                </a>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
