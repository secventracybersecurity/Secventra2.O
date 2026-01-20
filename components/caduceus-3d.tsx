"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export function Caduceus3D() {
  return (
    <div className="w-full h-full flex items-center justify-center relative select-none">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-blue-500/10 blur-[100px] rounded-full" />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 w-full h-full drop-shadow-2xl flex items-center justify-center"
      >
        <div className="relative w-full aspect-square max-w-[500px] overflow-hidden rounded-3xl border border-white/20 shadow-2xl backdrop-blur-sm bg-gradient-to-br from-white/10 to-transparent">
          <Image
            src="/smiling-doctor.png"
            alt="Dr. Sahil Girdhar"
            fill
            className="object-cover object-top hover:scale-105 transition-transform duration-700"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          {/* Decorative Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent pointer-events-none" />
        </div>
        
        {/* Floating Badge */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-4 -right-4 bg-background/95 backdrop-blur border border-border p-4 rounded-2xl shadow-xl z-20 hidden md:block"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Available for</p>
              <p className="text-sm font-bold">Consultation</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
