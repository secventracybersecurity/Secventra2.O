"use client"

import { motion, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion"
import { ArrowRight, MessageSquare, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState, useRef } from "react"
import { WHATSAPP_NUMBER, EMAIL_ADDRESS } from "@/lib/constants"

export function HeroSection() {
  const [isMobile, setIsMobile] = useState(false)
  const containerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024)
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

    // Apple-style scaling effect: subtle enlarge on scroll
    const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.3])
    const imageOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
    const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
    const textY = useTransform(scrollYProgress, [0, 0.5], [0, -30])

    const x = useMotionValue(0)
    const y = useMotionValue(0)

    const mouseXSpring = useSpring(x, { stiffness: 100, damping: 30 })
    const mouseYSpring = useSpring(y, { stiffness: 100, damping: 30 })

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"])
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"])


  const handleMouseMove = (e: React.MouseEvent) => {
    if (isMobile) return
    const rect = e.currentTarget.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  const scrollToContact = () => {
    const element = document.querySelector("#contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const openWhatsApp = () => {
    const msg = encodeURIComponent("Hello Dr. Sahil, I would like to book an appointment.")
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank")
  }

  const openEmail = () => {
    const subject = encodeURIComponent("Appointment Request")
    const body = encodeURIComponent("Hello Dr. Sahil, I would like to book an appointment.")
    window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  }

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-[85vh] lg:min-h-screen flex items-center justify-center overflow-hidden bg-[#fafafa]"
    >
      {/* Premium background gradient - Apple Health Style */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.12),transparent_65%)]" />
        <div className="absolute bottom-0 right-0 w-full h-1/2 bg-gradient-to-t from-white to-transparent" />
      </div>

        <div className="container mx-auto px-6 relative z-10 pt-4 lg:pt-12 pb-20">
          {/* Desktop Hero Layout */}
          <div className="hidden lg:flex flex-row items-center gap-12">
            <motion.div 
              style={{ opacity: textOpacity, y: textY }}
              className="w-5/12 space-y-8 text-left"
            >
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  visible: { transition: { staggerChildren: 0.1 } }
                }}
                className="space-y-4"
              >
                  <motion.span variants={itemVariants} className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold tracking-wide uppercase">
                    Orthopedic Surgeon at Jindal Hospital Hisar
                  </motion.span>
                <motion.h1 variants={itemVariants} className="text-8xl font-bold tracking-tight text-slate-900 leading-[1.1]">
                  Precision in <br />
                  <span className="text-blue-600">Motion.</span>
                </motion.h1>
              </motion.div>
  
              <motion.p
                initial="hidden"
                animate="visible"
                variants={itemVariants}
                className="text-xl text-slate-600 max-w-xl leading-relaxed font-medium"
              >
                Dr. Sahil Girdhar combines advanced robotic technology with compassionate care to restore your mobility and life.
              </motion.p>
  
              <motion.div
                initial="hidden"
                animate="visible"
                variants={itemVariants}
                className="flex flex-wrap gap-4 pt-4"
              >
                <Button
                  size="lg"
                  onClick={scrollToContact}
                  className="h-16 px-8 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-lg font-semibold shadow-lg hover:shadow-xl transition-all active:scale-95"
                >
                  Book Appointment
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  size="lg"
                  onClick={openWhatsApp}
                  className="h-16 px-8 rounded-full bg-[#25D366] hover:bg-[#128C7E] text-white text-lg font-semibold shadow-lg hover:shadow-xl transition-all active:scale-95"
                >
                  <MessageSquare className="mr-2 w-5 h-5" />
                  WhatsApp
                </Button>
                <Link href="/profile">
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-16 px-8 rounded-full border-2 border-slate-200 hover:bg-slate-50 text-slate-900 text-lg font-semibold active:scale-95 transition-all"
                  >
                    View Profile
                  </Button>
                </Link>
              </motion.div>
  
              <motion.div
                initial="hidden"
                animate="visible"
                variants={itemVariants}
                className="grid grid-cols-3 gap-8 pt-10 border-t border-slate-100 max-w-lg"
              >
                <div className="space-y-1">
                  <p className="text-3xl font-bold text-slate-900">1k+</p>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Surgeries</p>
                </div>
                <div className="space-y-1 border-x border-slate-100 px-4">
                  <p className="text-3xl font-bold text-slate-900">99%</p>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Success</p>
                </div>
                <div className="space-y-1">
                  <p className="text-3xl font-bold text-slate-900">8+</p>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Expertise</p>
                </div>
              </motion.div>
            </motion.div>
  
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="w-7/12 flex justify-center"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                  rotateX,
                  rotateY,
                  perspective: 1200,
                  scale: imageScale,
                  opacity: imageOpacity
                }}
              >
                <div className="relative w-[750px] h-[850px] -mr-20">
                  <div className="absolute inset-20 rounded-full bg-blue-500/10 blur-[150px]" />
                  <motion.div
                    className="relative w-full h-full"
                    animate={{ y: [0, -15, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Image
                      src="/smiling-doctor.png"
                      alt="Dr. Sahil Girdhar"
                      fill
                      className="object-contain drop-shadow-[0_35px_60px_rgba(0,0,0,0.08)] scale-110"
                      priority
                    />
                  </motion.div>
                </div>
              </motion.div>
          </div>
  
            {/* Mobile-Only Hero Variant - Apple Health Style */}
              <div className="lg:hidden flex flex-col items-center text-center space-y-2 pt-0">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  style={{ scale: imageScale, opacity: imageOpacity }}
                  className="relative w-[340px] h-[400px] sm:w-[500px] sm:h-[550px] -mt-12"
                >
                  <Image
                    src="/smiling-doctor.png"
                    alt="Dr. Sahil Girdhar"
                    fill
                    className="object-contain scale-110"
                    priority
                  />
                </motion.div>
        
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={{
                    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
                  }}
                  style={{ opacity: textOpacity, y: textY }}
                  className="space-y-4 px-4 pb-8 relative z-20"
                >
                  <motion.div variants={itemVariants} className="space-y-1">
                    <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                      Dr. Sahil Girdhar
                    </h1>
                    <p className="text-blue-600 font-bold uppercase tracking-widest text-xs">
                      MBBS, MS (ORTHO), DNB, F.I.A.A
                    </p>
                  </motion.div>
        
                  <motion.p variants={itemVariants} className="text-xl sm:text-2xl font-bold text-slate-800 leading-tight">
                    Orthopedic Surgeon <br className="sm:hidden" /> @ Jindal Hospital Hisar
                  </motion.p>
        
                  <motion.p variants={itemVariants} className="text-slate-500 text-base md:text-lg leading-relaxed font-medium max-w-sm mx-auto">
                    Advanced robotic surgery and personalized care at Jindal Hospital Hisar.
                  </motion.p>
                  <motion.div variants={itemVariants} className="pt-6 flex flex-col items-center gap-3 w-full">
                    <Button
                      size="lg"
                      onClick={scrollToContact}
                      className="w-full max-w-[300px] h-14 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-lg font-bold shadow-lg"
                    >
                      Book Appointment
                    </Button>
                    <Button
                        size="lg"
                        onClick={openWhatsApp}
                        className="w-full max-w-[300px] h-14 rounded-full bg-[#25D366] hover:bg-[#128C7E] text-white text-lg font-bold shadow-lg"
                      >
                        <MessageSquare className="mr-2 w-5 h-5" />
                        Book via WhatsApp
                      </Button>
                    <Link href="/profile" className="w-full flex justify-center">
                      <Button
                        variant="link"
                        className="text-blue-600 font-bold flex items-center justify-center gap-2 text-lg hover:no-underline group h-auto py-2"
                      >
                        View Full Professional Profile 
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </motion.div>
                </motion.div>
              </div>
      </div>
    </section>
  )
}
