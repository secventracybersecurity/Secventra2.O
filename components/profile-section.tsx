"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence, useInView } from "framer-motion"
import { 
  Briefcase, 
  GraduationCap, 
  Award, 
  FileText, 
  Star, 
  CheckCircle2, 
  MapPin,
  Stethoscope,
  Microscope,
  ExternalLink
} from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useRef } from "react"
import Link from "next/link"

const tabs = [
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "expertise", label: "Expertise", icon: Stethoscope },
  { id: "certifications", label: "Certifications", icon: Award },
  { id: "publications", label: "Publications", icon: FileText },
]

const stats = [
  { label: "Surgeries Done", value: 1000, suffix: "+" },
  { label: "Success Rate", value: 99, suffix: "%" },
  { label: "Years Experience", value: 8, suffix: "+" },
]

function CountUp({ value, suffix, isMobile }: { value: number, suffix: string, isMobile: boolean }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      let start = 0
      const end = value
      const duration = isMobile ? 3 : 2 // Slower on mobile
      const increment = end / (60 * duration)
      
      const timer = setInterval(() => {
        start += increment
        if (start >= end) {
          setCount(end)
          clearInterval(timer)
        } else {
          setCount(Math.floor(start))
        }
      }, 1000 / 60)
      return () => clearInterval(timer)
    }
  }, [isInView, value, isMobile])

  return <span ref={ref}>{count}{suffix}</span>
}

const experience = [
  {
    role: "Department of Orthopedics",
    institution: "Jindal Hospital Hisar",
    period: "December 2023 - Present",
    achievements: [
      "Specialized in Advanced Trauma and Knee Arthroplasty",
      "Lead consultant for complex orthopedic cases",
      "Pioneer in minimally invasive orthopedic procedures",
    ]
  },
  {
    role: "Associate Consultant",
    institution: "Guru Jambheshwar Multispecialty Hospital, Agroha",
    period: "July 2023 - Nov 2023",
    achievements: [
      "Outpatient consultations and diagnosis",
      "Successful complex trauma surgeries",
      "Emergency orthopedic management",
    ]
  }
]

const education = [
  {
    degree: "MS (Ortho)",
    institution: "Gajra Raja Medical College, Gwalior",
    details: "Graduated in 2023. Specialized in advanced surgical techniques."
  },
  {
    degree: "DNB (Ortho)",
    institution: "Gajra Raja Medical College, Gwalior",
    details: "Certified in 2023 by the National Board of Examinations."
  },
  {
    degree: "MBBS",
    institution: "Pt. B.D Sharma University of Health Sciences, Rohtak",
    details: "Graduated in 2018. Strong foundation in medical sciences."
  }
]

const expertise = [
  "Advanced Trauma",
  "Knee Arthroplasty",
  "Knee Arthroscopic Procedures",
  "Spine Surgery (MIS)",
  "Sports Injuries",
  "Unicompartmental Knee Replacement",
  "Robotic Surgery",
  "Partial Knee Replacement"
]

const certifications = [
  "Certified OXFORD Partial Knee Replacement Surgeon",
  "Fellowship Advanced Trauma Course (Dr. D. D. Tanna)",
  "Fellowship Sunshine Advanced Knee Arthroplasty (Dr. Gurrava Reddy)",
  "Fellowship Knee Arthroscopic Course (Dr. Anant Joshi)",
  "Fellowship Advanced Spine Course - MIS",
  "Fellowship Unicompartmental Knee Replacement (Dr. Ammyn Rajani)",
  "Sports Injury Research Society Membership"
]

const publications = [
  { 
    title: "Bone Cement - Boon or Bane", 
    journal: "International Journal of Scientific Research, Vol 12, Issue 08, August 2023",
    doi: "10.3G10G/ljsr"
  },
  { 
    title: "Role of Bone Cement in Development of Hypoxia And Hypotension Intraoperatively...", 
    journal: "Volume 12, Issue 07, July 2023",
    doi: "10.3G10G/Gjra"
  },
  { 
    title: "Effect of Intra Articular Tranexamic Acid in Total Knee Replacement Dosage Recommendations...", 
    journal: "Gjra, Vol 14, Issue 5, May 2025"
  }
]

export function ProfileSection() {
  const [activeTab, setActiveTab] = useState("experience")
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  return (
    <section id="experience" className="py-16 lg:py-24 px-6 bg-white overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        {/* Experience Stats */}
        <div className="grid grid-cols-3 md:grid-cols-3 gap-2 md:gap-8 mb-12 md:mb-20">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.15, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-center p-3 md:p-8 rounded-2xl md:rounded-3xl bg-slate-50 border border-slate-100 group hover:bg-white hover:shadow-xl transition-all duration-500"
            >
              <h3 className="text-xl md:text-5xl font-bold text-slate-900 mb-1 md:mb-2 group-hover:text-blue-600 transition-colors">
                <CountUp value={stat.value} suffix={stat.suffix} isMobile={isMobile} />
              </h3>
              <p className="text-[8px] md:text-sm font-bold uppercase tracking-widest text-slate-400 group-hover:text-slate-500 transition-colors">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
            Clinical Excellence
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
            A track record of surgical precision and academic achievement in advanced orthopaedics.
          </p>
        </motion.div>

        {/* Tabbed Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 ${
                activeTab === tab.id
                  ? "bg-slate-900 text-white shadow-xl scale-105"
                  : "bg-slate-50 text-slate-500 hover:bg-slate-100"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
                {activeTab === "experience" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {experience.map((exp, i) => (
                      <Card key={i} className="p-5 md:p-8 border-slate-100 bg-slate-50/50 rounded-2xl md:rounded-3xl hover:bg-white hover:shadow-2xl transition-all duration-500 group">
                        <div className="flex justify-between items-start mb-4 md:mb-6">
                          <div>
                            <h3 className="text-lg md:text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{exp.role}</h3>
                            <p className="text-slate-500 font-medium flex items-center gap-2 mt-1">
                              <MapPin className="w-4 h-4" />
                              {exp.institution}
                            </p>
                          </div>
                          <span className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest">{exp.period}</span>
                        </div>
                        <div className="space-y-2 md:space-y-3">
                          {exp.achievements.map((ach, idx) => (
                            <div key={idx} className="flex items-start gap-2 md:gap-3 text-xs md:text-sm text-slate-600">
                              <CheckCircle2 className="w-3 h-3 md:w-4 md:h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                              <span>{ach}</span>
                            </div>
                          ))}
                        </div>
                      </Card>
                    ))}
                  </div>
                )}

              {activeTab === "education" && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {education.map((edu, i) => (
                    <Card key={i} className="p-8 border-slate-100 bg-slate-50/50 rounded-3xl text-center hover:bg-white hover:shadow-2xl transition-all duration-500">
                      <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto mb-6">
                        <GraduationCap className="w-6 h-6 text-blue-600" />
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 mb-2">{edu.degree}</h3>
                      <p className="text-sm font-bold text-blue-600 mb-3">{edu.institution}</p>
                      <p className="text-xs text-slate-400 leading-relaxed">{edu.details}</p>
                    </Card>
                  ))}
                </div>
              )}

              {/* ... other tabs would be similarly styled ... */}
              {activeTab === "expertise" && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {["Joint Replacement", "Arthroscopy", "Trauma Care", "Spine Surgery", "Sports Medicine", "Pediatric Ortho", "Oncology", "MIS"].map((item, i) => (
                    <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3">
                      <Star className="w-4 h-4 text-blue-500" />
                      <span className="text-sm font-bold text-slate-700">{item}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "certifications" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {["Sunshine Knee Fellowship 2025", "Advanced Spine Course 2024", "AO Trauma Pre-Basic 2022", "ICMR Research Certification"].map((cert, i) => (
                    <div key={i} className="p-4 rounded-2xl border border-slate-100 flex items-center gap-4">
                      <Award className="w-5 h-5 text-blue-600" />
                      <span className="text-sm font-bold text-slate-700">{cert}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "publications" && (
                <div className="space-y-4">
                  {[{ title: "Bone Cement: Boon or Bane", journal: "IJSR, 2023" }, { title: "Intra-Articular TXA in TKR", journal: "GJRA, 2025" }].map((pub, i) => (
                    <Card key={i} className="p-6 border-slate-100 bg-slate-50/50 rounded-3xl">
                      <div className="flex items-center gap-2 text-blue-600 mb-2">
                        <Microscope className="w-4 h-4" />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Scientific Publication</span>
                      </div>
                      <h3 className="font-bold text-lg text-slate-900 mb-1">{pub.title}</h3>
                      <p className="text-sm text-slate-500 font-medium italic">{pub.journal}</p>
                    </Card>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Link href="/profile">
            <Button
              size="lg"
              className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-6 rounded-2xl font-bold shadow-xl hover:shadow-2xl transition-all group"
            >
              View Full Professional Profile
              <ExternalLink className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
