"use client"

import { motion } from "framer-motion"
import { GraduationCap, BookOpen, Award, FileText } from "lucide-react"
import { Card } from "@/components/ui/card"

const education = [
  {
    degree: "DNB Orthopedic",
    institution: "National Board Examination",
    year: "Post MS",
    description: "Passed DNB Orthopedic with good grades",
  },
  {
    degree: "M.S. Orthopedics",
    institution: "Gajra Raja Medical College, Gwalior",
    year: "Residency",
    description: "A grade with expertise in trauma surgery, teaching registrar for 3 years",
  },
  {
    degree: "MBBS",
    institution: "Shaheed Hasan Khan Medical College, Nuh",
    year: "2018",
    description: "64% - Excellence in every subject with outstanding internship",
  },
]

const certifications = [
  "Advanced Spine Certificate Course - Endoscopy & UBE MIS Spine Navigation (2024)",
  "Sunshine Advanced Knee Arthroplasty Fellowship (2025)",
  "Virtual Fellowship in Basic Knee Arthroscopy (2025)",
  "AO Trauma Pre Basic Course (2022)",
  "Advanced Virtual Trauma Orthopedic Fellowship under D.D.Tanna",
  "Instructional Course in Uni-compartmental Knee Replacement",
  "Basic Course in Biomedical Research by ICMR (80%)",
  "Cadaveric Workshop & Sports Surgery Conclave (2025)",
]

const publications = [
  {
    title: "Role of Bone Cement in Development of Hypoxia and Hypotension",
    journal: "IJSR, Volume 12, Issue 08, August 2023",
  },
  {
    title: "Bone Cement - Boon or Bane",
    journal: "GJRA, Volume 12, Issue 07, July 2023",
  },
  {
    title: "Effect of Intra Articular Tranexamic Acid in Total Knee Replacement",
    journal: "GJRA, Volume 14, Issue 05, May 2025",
  },
]

export function EducationSection() {
  return (
    <section id="education" className="py-20 px-4 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto max-w-6xl">
        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
              Education & Training
            </h2>
          </div>

          <div className="grid gap-6">
            {education.map((edu, index) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ x: 10 }}
              >
                <Card className="p-6 hover:shadow-lg transition-all">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-2">{edu.degree}</h3>
                      <p className="text-lg text-muted-foreground mb-2">{edu.institution}</p>
                      <p className="text-sm text-muted-foreground">{edu.description}</p>
                    </div>
                    <div className="text-right">
                      <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500 to-emerald-500 text-white rounded-lg font-semibold">
                        {edu.year}
                      </span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center">
              <Award className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
              Certifications & Fellowships
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="p-4 h-full hover:shadow-lg transition-all">
                  <div className="flex items-start gap-3">
                    <BookOpen className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                    <p className="text-sm">{cert}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Publications */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
              Research & Publications
            </h2>
          </div>

          <div className="grid gap-6">
            {publications.map((pub, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ x: -10 }}
              >
                <Card className="p-6 hover:shadow-lg transition-all">
                  <h3 className="text-lg font-bold mb-2">{pub.title}</h3>
                  <p className="text-sm text-muted-foreground">{pub.journal}</p>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-8">
            <Card className="p-6 bg-gradient-to-r from-blue-500/10 to-emerald-500/10 border-2 border-blue-200">
              <div className="flex items-start gap-4">
                <Award className="w-8 h-8 text-blue-600 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-lg mb-2">Additional Achievements</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• E-poster presentation at Sports Surgery Conclave 2025 on artificial grafts in ACL surgery</li>
                    <li>• Member of Sports Injury Research Society</li>
                    <li>• Member of Junior Doctor Association, Gwalior</li>
                    <li>• Conducted multiple CME and conferences during residency</li>
                  </ul>
                </div>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
