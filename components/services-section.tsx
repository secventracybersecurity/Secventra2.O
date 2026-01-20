"use client"

import { motion } from "framer-motion"
import { Activity, Bone, Heart, Stethoscope, Syringe, Baby, Radiation, Scissors, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const services = [
  {
    icon: Bone,
    title: "Joint Replacement",
    description: "Specializing in Robotic & Conventional TKR, Total Hip Arthroplasty (MIS), and complex revision surgeries.",
    image: "/hip-replacement.jpg"
  },
  {
    icon: Scissors,
    title: "Arthroscopy",
    description: "Minimally invasive keyhole surgeries for ACL reconstruction, meniscus repairs, and shoulder instability.",
    image: "/surgery-room.jpg"
  },
  {
    icon: Activity,
    title: "Complex Trauma",
    description: "Expert management of multi-fragmentary fractures and poly-trauma using advanced fixation systems.",
    image: "/knee-xray.jpg"
  },
  {
    icon: Heart,
    title: "Spine Care",
    description: "Advanced treatment for disc herniation and spinal stenosis using MIS and endoscopic techniques.",
    image: "/spine-care.jpg"
  },
  {
    icon: Stethoscope,
    title: "Sports Medicine",
    description: "Dedicated protocols for athletes, focusing on rapid recovery and performance restoration.",
    image: "/sports-injury.jpg"
  },
  {
    icon: Baby,
    title: "Pediatric Ortho",
    description: "Corrective procedures for congenital deformities and childhood orthopedic conditions.",
    image: "/smiling-doctor.png"
  }
]

export function ServicesSection() {
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
  }

    const containerVariants = {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0.2,
          delayChildren: 0.1
        }
      }
    }

    const itemVariants = {
      hidden: { opacity: 0, y: 30 },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: 1.2,
          ease: [0.22, 1, 0.36, 1]
        }
      }
    }


  return (
    <section id="services" className="py-16 lg:py-24 px-6 bg-[#fafafa]">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="mb-20"
        >
          <motion.span variants={itemVariants} className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-xs font-bold tracking-widest uppercase mb-4">
            Surgical Specialties
          </motion.span>
          <motion.h2 variants={itemVariants} className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight mb-6">
            Advanced Clinical <br />
            <span className="text-slate-400">Solutions.</span>
          </motion.h2>
        </motion.div>

        {/* Horizontal Scroll on Mobile, Grid on Desktop */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="flex overflow-x-auto pb-12 gap-6 snap-x snap-mandatory scrollbar-hide -mx-6 px-6 lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0 lg:gap-10 lg:mx-0 lg:px-0"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className="group relative min-w-[300px] sm:min-w-[350px] lg:min-w-0 snap-center flex flex-col"
            >
              <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden mb-6 shadow-2xl transition-all duration-700 group-hover:shadow-blue-500/10">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-60 transition-opacity group-hover:opacity-40" />
                
                <div className="absolute bottom-10 left-10 right-10">
                  <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-xl flex items-center justify-center mb-4 border border-white/30">
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-slate-200 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 line-clamp-2">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="px-4">
                <button 
                  onClick={scrollToContact}
                  className="flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-blue-600 transition-colors group/btn"
                >
                  Learn more
                  <ChevronRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-20 p-12 rounded-[40px] bg-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="max-w-xl">
            <h3 className="text-3xl font-bold mb-4">Ready to restore your mobility?</h3>
            <p className="text-slate-400">Schedule a comprehensive consultation with Dr. Sahil Girdhar at Jindal Hospital Hisar.</p>
          </div>
          <Button 
            size="lg" 
            onClick={scrollToContact}
            className="h-16 px-10 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-lg shadow-xl shadow-blue-500/20"
          >
            Book Appointment
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
