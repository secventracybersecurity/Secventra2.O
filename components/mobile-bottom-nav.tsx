"use client"

import { motion } from "framer-motion"
import { Phone, MessageCircle, Calendar, Home, Bot } from "lucide-react"
import { cn } from "@/lib/utils"
import { WHATSAPP_NUMBER } from "@/lib/constants"

export function MobileBottomNav({ onBotClick }: { onBotClick?: () => void }) {
  const navItems = [
    { 
      icon: Home, 
      label: "Home", 
      href: "#home",
      color: "text-slate-700"
    },
    { 
      icon: Bot, 
      label: "AI Chat", 
      onClick: onBotClick,
      color: "text-blue-600"
    },
    { 
      icon: Calendar, 
      label: "Book", 
      href: "#contact",
      color: "text-white",
      primary: true 
    },
    { 
      icon: Phone, 
      label: "Call", 
      href: `tel:+${WHATSAPP_NUMBER}`,
      color: "text-slate-700"
    },
    { 
      icon: MessageCircle, 
      label: "WhatsApp", 
      href: `https://wa.me/${WHATSAPP_NUMBER}`,
      color: "text-emerald-600"
    },
  ]

  const scrollToSection = (href?: string) => {
    if (!href) return
    if (href.startsWith("#")) {
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    } else {
      window.open(href, '_blank')
    }
  }

  return (
    <div className="lg:hidden fixed bottom-2 left-0 right-0 z-[100] px-4 pb-[env(safe-area-inset-bottom,0px)]">
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-[420px] bg-white/80 dark:bg-black/80 backdrop-blur-2xl border border-white/40 dark:border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.15)] rounded-[2.5rem] p-1 flex items-center justify-between gap-1"
        >
        {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => item.onClick ? item.onClick() : scrollToSection(item.href)}
              className={cn(
                "flex flex-col items-center justify-center gap-1.5 flex-1 py-3 rounded-[2rem] transition-all active:scale-90",
                item.primary 
                  ? "bg-slate-900 text-white shadow-[0_4px_12px_rgba(0,0,0,0.2)] scale-[1.05]" 
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100/50 dark:hover:bg-white/5"
              )}
            >
              <item.icon className={cn("w-5 h-5", item.primary ? "text-white" : item.color)} strokeWidth={item.primary ? 2.5 : 2} />
              <span className={cn(
                  "text-[8px] font-bold uppercase tracking-[0.05em] text-center px-0.5",
                  item.primary ? "text-white" : "text-slate-500"
              )}>
                  {item.label}
              </span>
            </button>
        ))}
      </motion.div>
    </div>
  )
}
