"use client"

import { motion } from "framer-motion"
import { 
  GraduationCap, 
  Award, 
  Briefcase, 
  BookOpen, 
  ExternalLink, 
  Calendar, 
  CheckCircle2, 
  ChevronLeft,
  ShieldCheck,
  User,
  Trophy,
  FileText,
  MessageSquare,
  Mail
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { WHATSAPP_NUMBER, EMAIL_ADDRESS } from "@/lib/constants"

const education = [
  {
    degree: "MS (Ortho) - Gajra Raja Medical College, Gwalior (2023)",
  },
  {
    degree: "DNB (Ortho) - Gajra Raja Medical College, Gwalior (2023)",
  },
  {
    degree: "MBBS - Pt. B.D. Sharma University of Health Sciences, Rohtak (2018)",
  }
]

const experience = [
  {
    role: "Department of Orthopaedics at N.C. Jindal Institute of Medical Sciences (NCJIMS), Hisar",
  },
  {
    role: "Formerly worked at Aadhar Hospital, Hisar",
  }
]

const fellowships = [
  "Fellowship Advanced Trauma Course under Dr. D. D. Tanna",
  "Fellowship Sunshine Advanced Knee Arthroplasty under Dr. Gurrava Reddy",
  "Fellowship Knee Arthroscopic Course under Dr. Anant Joshi",
  "Fellowship Advanced Spine Course - MIS",
  "Sports Injury Research Society Membership",
  "Fellowship Unicompartmental Knee Replacement under Dr. Ammyn Rajani",
  "Certified OXFORD Partial Knee Replacement Surgeon"
]

const publications = [
  {
    title: "Bone Cement – Boon or Bane (Volume 12 | Issue 08 | August 2023)",
  },
  {
    title: "Role of Bone Cement in Hypoxia and Hypotension Intraoperatively in Cemented Total Hip Arthroplasty and Cemented Bipolar Hemiarthroplasty (Volume 12 | Issue 07 | July 2023)",
  },
  {
    title: "Effect of Intra Articular Tranexamic Acid in Total Knee Replacement (Volume 14 | Issue 05 | May 2025)",
  }
]

export default function ProfilePage() {
  const openWhatsApp = () => {
    const msg = encodeURIComponent("Hello Dr. Sahil, I would like to book an appointment.")
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank")
  }

  const openEmail = () => {
    const subject = encodeURIComponent("Appointment Request")
    const body = encodeURIComponent("Hello Dr. Sahil, I would like to book an appointment.")
    window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`
  }

  return (
    <div className="bg-[#f8f9fa] min-h-screen font-sans">
      {/* Dark Header */}
      <div className="bg-[#0a0a0a] text-white pt-8 pb-12 px-4">
        <div className="max-w-2xl mx-auto">
          <Link href="/" className="inline-flex items-center text-sm text-gray-400 hover:text-white mb-8 transition-colors">
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back to Home
          </Link>

          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-[#1a1a1a] text-[#4ade80] text-[10px] font-bold px-3 py-1 rounded-full border border-[#333]">
              Orthopedics Specialist
            </span>
            <span className="bg-[#1a1a1a] text-[#4ade80] text-[10px] font-bold px-3 py-1 rounded-full border border-[#333] flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              Verified Institutional Profile
            </span>
          </div>

          <h1 className="text-4xl font-bold mb-4 tracking-tight text-white">Dr. Sahil Girdhar</h1>
          
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-8">
            <Calendar className="w-4 h-4" />
            <span>OPD: Tuesday, Wednesday, Friday, Saturday</span>
          </div>

            <div className="w-full">
              <Button 
                onClick={openWhatsApp}
                className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white py-6 rounded-xl font-bold transition-all flex items-center justify-center gap-2 text-lg shadow-lg"
              >
                <MessageSquare className="w-6 h-6" />
                Book via WhatsApp
              </Button>
            </div>
          
          <div className="mt-4">
            <a 
              href="https://ncjims.org/docinfo.html#DrSahilgirdhar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full bg-[#1a1a1a] hover:bg-[#222] text-white border border-[#333] py-3 rounded-xl font-medium transition-all group text-sm"
            >
              View NCJIMS Official Profile
              <ExternalLink className="w-4 h-4 ml-2 opacity-50 group-hover:opacity-100 transition-opacity" />
            </a>
          </div>
        </div>
      </div>

      {/* Content Sections */}
      <div className="max-w-2xl mx-auto px-4 -mt-6 pb-20 space-y-4">
        {/* About Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
        >
          <div className="flex items-start gap-4">
            <div className="bg-gray-50 p-3 rounded-xl">
              <User className="w-6 h-6 text-gray-400" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-2">About Dr. Sahil</h2>
              <p className="text-gray-600 leading-relaxed italic">
                "Dedicated to providing advanced orthopedic care with a focus on patient recovery and precision surgery. Specialized in trauma, arthroplasty, and sports injuries."
              </p>
              <p className="mt-4 text-[10px] text-gray-400">
                * Professional details referenced from official NCJIMS website
              </p>
            </div>
          </div>
        </motion.div>

        {/* Education Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
        >
          <div className="flex items-start gap-4">
            <div className="bg-gray-50 p-3 rounded-xl">
              <GraduationCap className="w-6 h-6 text-gray-400" />
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Academic Qualifications</h2>
              <ul className="space-y-4">
                {education.map((edu, i) => (
                  <li key={i} className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-sm bg-gray-300 mt-2 flex-shrink-0" />
                    <span className="text-gray-700 text-sm font-medium leading-snug">{edu.degree}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Experience Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
        >
          <div className="flex items-start gap-4">
            <div className="bg-gray-50 p-3 rounded-xl">
              <Briefcase className="w-6 h-6 text-gray-400" />
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Professional Experience</h2>
              <ul className="space-y-4">
                {experience.map((exp, i) => (
                  <li key={i} className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-gray-900 mt-2 flex-shrink-0" />
                    <span className="text-gray-700 text-sm font-medium leading-snug">{exp.role}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Fellowships Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
        >
          <div className="flex items-start gap-4">
            <div className="bg-gray-50 p-3 rounded-xl">
              <Trophy className="w-6 h-6 text-gray-400" />
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Fellowships & Achievements</h2>
              <div className="grid grid-cols-1 gap-3">
                {fellowships.map((f, i) => (
                  <div key={i} className="flex items-start gap-3 bg-gray-50 p-3 rounded-xl border border-gray-100/50">
                    <CheckCircle2 className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-[13px] font-medium leading-tight">{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Publications Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
        >
          <div className="flex items-start gap-4">
            <div className="bg-gray-50 p-3 rounded-xl">
              <FileText className="w-6 h-6 text-gray-400" />
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Scientific Publications</h2>
              <ul className="space-y-6">
                {publications.map((pub, i) => (
                  <li key={i} className="border-l-2 border-gray-100 pl-4 py-1">
                    <span className="text-gray-700 text-sm font-medium leading-relaxed block">{pub.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Final CTA Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-blue-600 to-emerald-600 rounded-2xl p-8 text-white text-center shadow-xl"
        >
          <h2 className="text-2xl font-bold mb-2">Need an Expert Opinion?</h2>
          <p className="text-blue-50 text-sm mb-6">Book your consultation directly with Dr. Sahil Girdhar</p>
          <div className="flex flex-col gap-3">
            <Button 
              onClick={openWhatsApp}
              className="bg-white text-blue-600 hover:bg-blue-50 h-14 rounded-xl font-bold text-lg"
            >
              <MessageSquare className="w-5 h-5 mr-2" />
              WhatsApp Now
            </Button>
            <Button 
              onClick={openEmail}
              className="bg-transparent border-2 border-white/30 text-white hover:bg-white/10 h-14 rounded-xl font-bold text-lg"
            >
              <Mail className="w-5 h-5 mr-2" />
              Email Inquiry
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
