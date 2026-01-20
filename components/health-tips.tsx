"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Lightbulb, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const tips = [
  {
    title: "Protect Your Joints",
    content: "Maintain a healthy weight to reduce stress on your knees and hips. Every pound lost reduces the load on your knees by four pounds.",
    category: "Weight Management"
  },
  {
    title: "Stay Active",
    content: "Low-impact exercises like swimming and cycling strengthen muscles around joints without causing excessive wear and tear.",
    category: "Exercise"
  },
  {
    title: "Postural Awareness",
    content: "Ensure your workstation is ergonomically set up. Keep your spine neutral and take frequent breaks to stretch.",
    category: "Ergonomics"
  },
  {
    title: "Calcium & Vitamin D",
    content: "Ensure adequate intake of calcium and Vitamin D to maintain bone density and prevent osteoporosis later in life.",
    category: "Nutrition"
  }
]

export function HealthTips() {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((prev) => (prev + 1) % tips.length)
  const prev = () => setCurrent((prev) => (prev - 1 + tips.length) % tips.length)

  return (
    <section className="py-16 lg:py-24 px-4 bg-gradient-to-br from-blue-600 to-indigo-900 overflow-hidden relative">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-20 h-20 md:w-96 md:h-96 bg-white rounded-full blur-[30px] md:blur-[100px] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-20 h-20 md:w-96 md:h-96 bg-white rounded-full blur-[30px] md:blur-[100px] translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container mx-auto max-w-5xl relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            className="w-20 h-20 bg-white/20 backdrop-blur-xl rounded-3xl flex items-center justify-center mx-auto mb-8"
          >
            <Lightbulb className="w-10 h-10 text-yellow-300" />
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter">Daily Health Tips</h2>
          <p className="text-blue-100/80 max-w-2xl mx-auto font-medium">
            Expert advice to keep your bones strong and joints flexible. Small changes lead to big results.
          </p>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[3rem] p-8 md:p-16 text-center"
            >
              <span className="text-blue-300 font-black uppercase tracking-[0.3em] text-xs mb-4 block">
                {tips[current].category}
              </span>
              <h3 className="text-3xl md:text-5xl font-black text-white mb-8 tracking-tight">
                {tips[current].title}
              </h3>
              <p className="text-xl md:text-2xl text-blue-50 leading-relaxed font-medium mb-12">
                "{tips[current].content}"
              </p>
              
              <div className="flex items-center justify-center gap-4">
                <div className="flex items-center gap-2 text-emerald-400 font-black uppercase tracking-widest text-xs">
                  <CheckCircle2 className="w-4 h-4" />
                  Doctor Recommended
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-12">
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              className="w-16 h-16 rounded-full bg-white/5 border-white/10 hover:bg-white/20 text-white"
            >
              <ChevronLeft className="w-8 h-8" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={next}
              className="w-16 h-16 rounded-full bg-white/5 border-white/10 hover:bg-white/20 text-white"
            >
              <ChevronRight className="w-8 h-8" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
