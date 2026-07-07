"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { ArrowUpRight, Github, Linkedin, Mail, Phone } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

const contacts = [
  {
    label: "Email",
    value: "adwait.rane24@spit.ac.in",
    href: "mailto:adwait.rane24@spit.ac.in",
    icon: Mail,
  },
  {
    label: "Phone",
    value: "+91 93216 24501",
    href: "tel:+919321624501",
    icon: Phone,
  },
  {
    label: "GitHub",
    value: "adwaitrane24-max",
    href: "https://github.com/adwaitrane24-max",
    icon: Github,
  },
  {
    label: "LinkedIn",
    value: "adwait-rane",
    href: "https://www.linkedin.com/in/adwait-rane-724833343/",
    icon: Linkedin,
  },
]

export function Footer() {
  const [time, setTime] = useState("")
  const [isHovered, setIsHovered] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const hours = now.getHours().toString().padStart(2, "0")
      const minutes = now.getMinutes().toString().padStart(2, "0")
      const seconds = now.getSeconds().toString().padStart(2, "0")
      const milliseconds = now.getMilliseconds().toString().padStart(3, "0")
      setTime(`${hours}:${minutes}:${seconds}.${milliseconds}`)
    }

    updateTime()
    const interval = setInterval(updateTime, 10)
    return () => clearInterval(interval)
  }, [])

  return (
    <footer id="contact" className="relative">
      {/* Main CTA */}
      <motion.button
        type="button"
        onClick={() => setIsOpen(true)}
        data-cursor-hover
        className="relative block w-full overflow-hidden text-left"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Background Curtain */}
        <motion.div
          className="absolute inset-0 bg-[#2563eb]"
          initial={{ y: "100%" }}
          animate={{ y: isHovered ? "0%" : "100%" }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        />

        {/* Content */}
        <div className="relative py-16 md:py-24 px-8 md:px-12 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <motion.h2
              className="font-sans text-4xl md:text-6xl lg:text-8xl font-light tracking-tight text-center md:text-left"
              animate={{
                color: isHovered ? "#050505" : "#fafafa",
              }}
              transition={{ duration: 0.3 }}
            >
              Let's <span className="italic">Collaborate</span>
            </motion.h2>

            <motion.div
              animate={{
                rotate: isHovered ? 45 : 0,
                color: isHovered ? "#050505" : "#fafafa",
              }}
              transition={{ duration: 0.3 }}
            >
              <ArrowUpRight className="w-12 h-12 md:w-16 md:h-16" />
            </motion.div>
          </div>
        </div>
      </motion.button>

      {/* Footer Info */}
      <div className="px-8 md:px-12 py-8 border-t border-white/10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Local Time */}
          <div className="font-mono text-xs tracking-widest text-muted-foreground">
            <span className="mr-2">LOCAL TIME</span>
            <span className="text-white tabular-nums">{time}</span>
          </div>

          {/* Links */}
          <div className="flex gap-8">
            {[
              { label: "LinkedIn", href: "https://www.linkedin.com/in/adwait-rane-724833343/" },
              { label: "GitHub", href: "https://github.com/adwaitrane24-max" },
              { label: "Resume", href: "/Adwait-Rane-Resume.pdf" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover
                className="font-mono text-xs tracking-widest text-muted-foreground hover:text-white transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="font-mono text-xs tracking-widest text-muted-foreground">© {new Date().getFullYear()}</p>
        </div>
      </div>

      {/* Reach-Out Modal */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="bg-[#0a0a0a] border-white/10 sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-sans text-3xl md:text-4xl font-light tracking-tight text-white">
              Let's <span className="italic">Collaborate</span>
            </DialogTitle>
            <DialogDescription className="font-sans text-sm md:text-base text-muted-foreground pt-1">
              Open to internships in Agentic Automation & Fintech. Pick whichever way works best.
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {contacts.map((contact) => {
              const Icon = contact.icon
              return (
                <a
                  key={contact.label}
                  href={contact.href}
                  target={contact.href.startsWith("http") ? "_blank" : undefined}
                  rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  data-cursor-hover
                  className="group flex items-center gap-3 px-4 py-3 border border-white/15 rounded-xl hover:bg-white hover:text-black transition-colors duration-300"
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground group-hover:text-black/60">
                      {contact.label}
                    </p>
                    <p className="font-sans text-sm truncate">{contact.value}</p>
                  </div>
                </a>
              )
            })}
          </div>
        </DialogContent>
      </Dialog>
    </footer>
  )
}
