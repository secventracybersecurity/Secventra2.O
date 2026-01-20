"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Sparkles, Star, Quote } from "lucide-react"

const successStories = [
  {
    image: "/senior-man-joy.png",
    title: "Joint Replacement",
    description: "Successfully regained mobility after bilateral knee replacement surgery.",
    category: "Success Story",
    tag: "Life Restored"
  },
  {
    image: "/athletic-man-smiling.png",
    title: "Sports Recovery",
    description: "Returned to professional sports within 6 months of ACL reconstruction.",
    category: "Athlete",
    tag: "Back in Game"
  },
  {
    image: "/middle-aged-woman-smiling.png",
    title: "Spine Care",
    description: "Minimally invasive spine surgery provided relief from chronic back pain.",
    category: "Patient Care",
    tag: "Pain Free"
  },
  {
    image: "/professional-woman-smiling.png",
    title: "Trauma Recovery",
    description: "Comprehensive care for complex fracture leads to full functional recovery.",
    category: "Trauma",
    tag: "Fully Healed"
  }
]

export function SuccessGallery() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  }

    const itemVariants = {
      hidden: { opacity: 0, scale: 0.98, y: 30 },
      visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: {
          duration: 1.2,
          ease: [0.22, 1, 0.36, 1]
        }
      }
    }


  return (
    <section className="py-12 lg:py-24 px-6 bg-white overflow-hidden">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="text-center mb-10 lg:mb-20"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 mb-6">
            <Sparkles className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Patient Results</span>
          </motion.div>
          <motion.h2 variants={itemVariants} className="text-3xl md:text-6xl font-bold text-slate-900 tracking-tight mb-4 lg:mb-6">
            Success Stories.
          </motion.h2>
          <motion.p variants={itemVariants} className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Witness the real-world impact of advanced orthopedic care through our patient journeys.
          </motion.p>
        </motion.div>

        {/* Horizontal Scroll on Mobile, Grid on Desktop */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="flex overflow-x-auto pb-8 lg:pb-0 gap-6 lg:gap-8 snap-x snap-mandatory scrollbar-hide -mx-6 px-6 lg:grid lg:grid-cols-4 lg:overflow-visible lg:mx-0 lg:px-0"
        >
          {successStories.map((story, index) => (
            <motion.div
              key={story.title}
              variants={itemVariants}
              className="group relative h-[400px] lg:h-[500px] min-w-[280px] sm:min-w-[320px] lg:min-w-0 snap-center rounded-[30px] lg:rounded-[40px] overflow-hidden shadow-2xl transition-all duration-700 hover:shadow-blue-500/10"
            >
              <Image
                src={story.image}
                alt={story.title}
                fill
                className="object-cover transition-transform duration-[1500ms] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/10 to-transparent opacity-80" />
              
              <div className="absolute top-6 left-6 lg:top-8 lg:left-8">
                <div className="bg-white/10 backdrop-blur-md rounded-full px-3 py-1 lg:px-4 lg:py-1.5 flex items-center gap-2 border border-white/20">
                  <div className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[9px] lg:text-[10px] font-bold text-white uppercase tracking-widest">{story.tag}</span>
                </div>
              </div>

              <div className="absolute bottom-6 left-6 right-6 lg:bottom-10 lg:left-8 lg:right-8 text-white">
                <Quote className="w-6 h-6 lg:w-8 lg:h-8 text-blue-500 mb-3 lg:mb-4 opacity-50" />
                <h3 className="text-xl lg:text-2xl font-bold mb-2 lg:mb-3 leading-tight">{story.title}</h3>
                <p className="text-xs lg:text-sm text-slate-300 leading-relaxed opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-700">
                  {story.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
