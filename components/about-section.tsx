"use client"

import { motion } from "framer-motion"
import { Award, GraduationCap, Users, TrendingUp, BookOpen, Microscope, ExternalLink } from "lucide-react"
import { Card } from "@/components/ui/card"
import Link from "next/link"

const credentials = [
  {
    icon: GraduationCap,
    title: "Education",
    description: "MBBS, M.S. Ortho, DNB Ortho - Highly qualified orthopedic surgeon",
  },
  {
    icon: Award,
    title: "Certifications",
    description: "AO Trauma, Advanced Spine, Knee Arthroplasty Fellowship",
  },
    {
      icon: Users,
      title: "Experience",
      description: "Senior Resident at Jindal Hospital Hisar",
    },
  {
    icon: TrendingUp,
    title: "Specializations",
    description: "Joint Replacement, Arthroscopy, Trauma & Sports Medicine",
  },
  {
    icon: Microscope,
    title: "Research",
    description: "Published papers on bone cement and tranexamic acid",
  },
  {
    icon: BookOpen,
    title: "Teaching",
    description: "Teaching registrar with 3+ years of mentoring experience",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-12 lg:py-20 px-4 bg-muted/10">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Doctor Image/Avatar */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
                      <div style={{ perspective: 1000 }}>
                            <motion.div
                                whileHover={{ scale: 1.02, rotateY: 5 }}
                                transition={{ type: "spring", stiffness: 300 }}
                                className="relative w-full aspect-square flex items-center justify-center"
                                style={{ transformStyle: "preserve-3d" }}
                            >
                                <img
                                    src="/smiling-doctor.png"
                                    alt="Dr. Sahil Girdhar"
                                    className="w-full h-full object-contain scale-110 sm:scale-100"
                                />
                              </motion.div>
                          </div>


                {/* Floating Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, type: "spring" }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-2xl p-4 sm:p-6 shadow-xl z-20"
                >
                  <div className="text-white text-center">
                    <div className="text-2xl sm:text-3xl font-bold">1000+</div>
                    <div className="text-xs sm:text-sm uppercase tracking-wider font-semibold">Surgeries</div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* About Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6 text-center lg:text-left"
            >
              <div>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent"
                >
                  Dr. Sahil Girdhar
                </motion.h2>
                <p className="text-xl font-semibold text-muted-foreground mb-4">MBBS, M.S. Ortho, DNB Ortho</p>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-6 max-w-2xl mx-auto lg:mx-0">
                    Dr. Sahil Girdhar is a highly skilled orthopedic surgeon with extensive experience in diagnosing and
                    treating musculoskeletal injuries and disorders. Currently serving as Senior Resident at Jindal Hospital
                    Hisar, he specializes in joint replacement, arthroscopy, trauma surgery, pediatric
                    orthopedics, and sports injuries.
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0">
                    With advanced training in robotic knee replacement, minimally invasive surgery, and complex trauma
                    management, Dr. Girdhar is committed to delivering high-quality patient care through evidence-based
                    practices. His dedication to excellence is reflected in his achievement of reducing surgical site
                    infection rates to less than 1%.
                  </p>
                    <div className="pt-6 flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start">
                      <Link href="/profile" className="w-full sm:w-auto">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-emerald-600 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all text-lg"
                        >
                          View Full Professional Profile
                        </motion.button>
                      </Link>
                      <a 
                        href="https://ncjims.org/docinfo.html#DrSahilgirdhar" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto px-8 py-4 border-2 border-muted text-muted-foreground rounded-xl font-bold hover:bg-muted/50 transition-all flex items-center justify-center gap-2 text-lg"
                      >
                        Hospital Official Profile
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    </div>
                </div>


            {/* Credentials Grid */}
            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              {credentials.map((credential, index) => (
                <motion.div
                  key={credential.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <Card className="p-6 h-full hover:shadow-lg transition-all duration-300">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center mb-4">
                      <credential.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">{credential.title}</h3>
                    <p className="text-sm text-muted-foreground">{credential.description}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
