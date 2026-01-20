"use client"

import { motion } from "framer-motion"
import { Briefcase, Check } from "lucide-react"
import { Card } from "@/components/ui/card"

const experiences = [
  {
    role: "Senior Resident",
    institution: "Jindal Hospital Hisar",
    period: "December 2023 - Present",
    responsibilities: [
      "Total Knee Replacement (Robotic & Conventional)",
      "Total Hip Arthroplasty (Conventional & MIS)",
      "Pediatric Orthopedics",
      "Orthopedic Oncology",
      "Arthroscopic Surgeries",
      "Complex Trauma Management",
      "Unicompartmental Knee Replacement",
      "Revision Surgery",
      "Reduced surgical site infection rates to <1%",
    ],
  },
  {
    role: "Associate Consultant",
    institution: "Guru Jambeshwar Multi Speciality Hospital, Agroha",
    period: "July 2023 - November 2023",
    responsibilities: [
      "Conducted OPD consultations",
      "Performed multiple successful trauma surgeries",
      "Managed emergency orthopedic cases",
    ],
  },
  {
    role: "House Surgeon",
    institution: "Shaheed Hasan Khan Medical College, Nuh",
    period: "During MBBS",
    responsibilities: [
      "Developed keen interest in orthopedics",
      "Gained hands-on experience in orthopedic department",
      "Assisted in various orthopedic procedures",
    ],
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 px-4 bg-muted/10">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-emerald-600 flex items-center justify-center shadow-xl shadow-blue-500/20">
                <Briefcase className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-600 bg-clip-text text-transparent tracking-tight">
                Career Milestone
              </h2>
            </div>
            <p className="text-xl text-muted-foreground font-medium max-w-2xl">
              Transforming orthopedic care through dedication, expertise, and thousands of successful patient outcomes.
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-600/20 via-blue-600/50 to-emerald-600/20 hidden md:block rounded-full" />

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.role}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className="relative group"
                >
                  {/* Timeline Dot */}
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    className="absolute left-6 top-8 w-5 h-5 rounded-full bg-white border-4 border-blue-600 z-10 hidden md:block shadow-lg group-hover:scale-125 transition-transform" 
                  />

                  <Card className="md:ml-20 p-8 hover:shadow-[0_30px_60px_rgba(0,0,0,0.1)] transition-all duration-500 border-border/50 bg-card/50 backdrop-blur-sm rounded-[2rem]">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-8">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                           <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider">{exp.period}</span>
                        </div>
                        <h3 className="text-3xl font-black mb-2 group-hover:text-blue-600 transition-colors">{exp.role}</h3>
                        <p className="text-xl text-emerald-600 font-bold">{exp.institution}</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-bold text-sm uppercase tracking-[0.2em] text-muted-foreground mb-4">
                        Major Achievements
                      </h4>
                      <div className="grid sm:grid-cols-2 gap-4">
                        {exp.responsibilities.map((resp, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 + idx * 0.05 }}
                            className="flex items-start gap-3 p-4 rounded-2xl bg-muted/30 group/item hover:bg-muted/50 transition-colors"
                          >
                            <div className="mt-1 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 group-hover/item:bg-emerald-500 transition-colors">
                              <Check className="w-3 h-3 text-emerald-600 group-hover/item:text-white transition-colors" />
                            </div>
                            <span className="text-sm font-semibold text-foreground/80 leading-snug">{resp}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
      </div>
    </section>
  )
}
