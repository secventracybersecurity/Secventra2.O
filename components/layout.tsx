"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Link from "next/link"
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion"
import { Menu, X, Phone, Mail, MapPin, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Logo } from "./logo"
import { AIChatbot } from "./ai-chatbot"
import { MobileBottomNav } from "./mobile-bottom-nav"
import { WHATSAPP_NUMBER, EMAIL_ADDRESS } from "@/lib/constants"

const navItems = [
  { name: "Home", href: "#home" },
  { name: "Profile", href: "/profile" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Services", href: "#services" },
  { name: "Feedback", href: "#feedback" },
  { name: "Contact", href: "#contact" },
]

export function Layout({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isChatOpen, setIsChatOpen] = useState(false)
  const { scrollYProgress, scrollY } = useScroll()
  const [isAtTop, setIsAtTop] = useState(true)

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsAtTop(latest < 50)
    })
  }, [scrollY])
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  const scrollToSection = (href: string) => {
    if (href.startsWith("#")) {
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
        setMobileMenuOpen(false)
      }
    } else {
      // Normal link
      window.location.href = href
    }
  }

  return (
    <div className="min-h-screen bg-background selection:bg-blue-100 selection:text-blue-900 overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-600 z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Header */}
      <header className={`sticky top-0 z-50 bg-white dark:bg-black lg:bg-white/40 lg:dark:bg-black/40 lg:backdrop-blur-[20px] border-b border-white/20 dark:border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.1)] transition-all duration-300 ${isAtTop ? 'lg:translate-y-0 translate-y-0 opacity-100' : 'translate-y-0 opacity-100'}`}>
        <nav className="container mx-auto px-4 py-3 md:py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 md:gap-3 group">
              <Logo className="w-10 h-10 md:w-12 md:h-12 group-hover:rotate-12 transition-transform duration-500" />
              <div className="flex flex-col">
                <span className="text-lg md:text-2xl font-black bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent tracking-tighter">
                  Dr. Sahil Girdhar
                </span>
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-muted-foreground hidden sm:block">
                  Orthopedic Specialist
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className="text-foreground/70 hover:text-blue-600 transition-all font-bold text-sm uppercase tracking-widest relative group"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full" />
                </button>
              ))}
              <Button
                onClick={() => scrollToSection("#contact")}
                className="bg-gradient-to-r from-blue-600 to-emerald-600 hover:opacity-90 hover:scale-105 transition-all shadow-xl font-bold px-6 rounded-full"
              >
                Book Appointment
              </Button>
            </div>

            {/* Remove mobile menu button entirely per request */}
            <div className="lg:hidden" />
          </div>

          {/* Remove mobile menu dropdown per request */}
        </nav>
      </header>

      {/* Main Content */}
      <main className="relative">{children}</main>

        <footer className="bg-muted/30 border-t border-border py-10 md:py-16">
          <div className="container mx-auto px-4">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
              <div className="space-y-4 md:space-y-6">
                <div className="flex items-center gap-3">
                  <Logo className="w-10 h-10 md:w-12 md:h-12" />
                  <h3 className="font-black text-xl md:text-2xl tracking-tighter">Dr. Sahil Girdhar</h3>
                </div>
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed font-medium">
                  Expert orthopedic surgeon specializing in advanced joint replacement, arthroscopy, and complex trauma medicine. Transforming lives through surgical excellence.
                </p>
                <div className="flex gap-4">
                  {/* Social placeholders could go here */}
                </div>
              </div>
              <div>
                <h4 className="font-black text-base md:text-lg mb-4 md:mb-6 uppercase tracking-widest text-blue-600">Quick Links</h4>
                <div className="space-y-2 md:space-y-4">
                  {navItems.map((item) => (
                    <button
                      key={item.name}
                      onClick={() => scrollToSection(item.href)}
                      className="block text-xs md:text-sm font-bold text-muted-foreground hover:text-blue-600 transition-colors"
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-black text-base md:text-lg mb-4 md:mb-6 uppercase tracking-widest text-blue-600">Contact Info</h4>
                <div className="space-y-3 md:space-y-4">
                  <a href={`tel:+${WHATSAPP_NUMBER}`} className="flex items-center gap-3 group">
                    <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-blue-100 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                      <Phone size={12} className="text-blue-600 group-hover:text-white" />
                    </div>
                    <span className="text-xs md:text-sm font-bold text-muted-foreground group-hover:text-foreground">+{WHATSAPP_NUMBER}</span>
                  </a>
                  <a
                    href={`mailto:${EMAIL_ADDRESS}`}
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-emerald-100 flex items-center justify-center group-hover:bg-emerald-600 transition-colors">
                      <Mail size={12} className="text-emerald-600 group-hover:text-white" />
                    </div>
                    <span className="text-xs md:text-sm font-bold text-muted-foreground group-hover:text-foreground break-all">{EMAIL_ADDRESS}</span>
                  </a>
                </div>
              </div>
              <div>
                <h4 className="font-black text-base md:text-lg mb-4 md:mb-6 uppercase tracking-widest text-blue-600">Location</h4>
                <div className="space-y-3 md:space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-indigo-100 flex items-center justify-center">
                      <MapPin size={12} className="text-indigo-600" />
                    </div>
                      <div className="text-xs md:text-sm font-bold text-muted-foreground">
                        <p>Jindal Hospital Hisar</p>
                        <p>Haryana, India</p>
                      </div>
                  </div>
                  <div className="p-3 md:p-4 rounded-xl md:rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
                     <p className="text-[10px] md:text-xs font-black text-emerald-600 uppercase tracking-widest">Emergency Services</p>
                     <p className="text-xs md:text-sm font-bold mt-1 text-emerald-700">Available 24/7</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-10 md:mt-16 pt-6 md:pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] md:text-xs font-bold text-muted-foreground uppercase tracking-widest">
              <p>&copy; 2025 Dr. Sahil Girdhar. All rights reserved.</p>
              <p>Designed for Excellence</p>
            </div>
          </div>
        </footer>

        {/* Global AIChatbot instance */}
        <AIChatbot 
          isOpen={isChatOpen} 
          onOpenChange={setIsChatOpen} 
          hideFloatingButtons={false} 
        />
        
        {/* Mobile Bottom Navigation - Always visible on mobile */}
        <MobileBottomNav onBotClick={() => setIsChatOpen(true)} />
      </div>
  )
}
