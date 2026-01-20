"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"
import { Card } from "@/components/ui/card"

const testimonials = [
  {
    name: "Sarah Johnson",
    condition: "Knee Replacement",
    rating: 5,
    text: "Dr. Sahil performed my knee replacement surgery, and I couldn't be happier with the results. His expertise and caring approach made the entire process smooth and stress-free.",
    image: "/professional-woman-smiling.png",
  },
  {
    name: "Michael Chen",
    condition: "Sports Injury",
    rating: 5,
    text: "As an athlete, I needed someone who understood the urgency of my recovery. Dr. Sahil's treatment plan got me back on the field faster than I expected. Highly recommend!",
    image: "/athletic-man-smiling.png",
  },
  {
    name: "Emily Rodriguez",
    condition: "Spine Care",
    rating: 5,
    text: "After years of chronic back pain, Dr. Sahil finally gave me relief. His thorough diagnosis and personalized treatment have truly changed my life.",
    image: "/middle-aged-woman-smiling.png",
  },
  {
    name: "David Thompson",
    condition: "Arthritis Management",
    rating: 5,
    text: "Dr. Sahil's comprehensive approach to managing my arthritis has been life-changing. He takes the time to explain everything and truly cares about his patients.",
    image: "/senior-man-joy.png",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 px-4 bg-muted/20">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
            Patient Success Stories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real experiences from patients who trusted us with their orthopedic care
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, rotateY: -90 }}
              whileInView={{ opacity: 1, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, rotateX: 2 }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <Card className="p-8 h-full relative overflow-hidden group hover:shadow-2xl transition-shadow duration-300">
                {/* Background Gradient */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-emerald-500/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500" />

                {/* Quote Icon */}
                <Quote className="absolute top-6 right-6 w-12 h-12 text-blue-500/20" />

                <div className="relative z-10">
                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                      >
                        <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      </motion.div>
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-foreground/90 mb-6 leading-relaxed">"{testimonial.text}"</p>

                  {/* Patient Info */}
                  <div className="flex items-center gap-4">
                    <motion.div whileHover={{ scale: 1.1, rotate: 5 }} className="relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-full blur-sm" />
                      <img
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.name}
                        className="relative w-16 h-16 rounded-full object-cover border-2 border-background"
                      />
                    </motion.div>
                    <div>
                      <h4 className="font-bold text-lg">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.condition}</p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
