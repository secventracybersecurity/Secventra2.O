"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { MapPin, Phone, Mail, Clock, Send, Loader2, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { supabase } from "@/lib/supabase"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { WHATSAPP_NUMBER, EMAIL_ADDRESS } from "@/lib/constants"

const SERVICES = [
  "General Consultation",
  "Orthopedic Surgery",
  "Physical Therapy",
  "Sports Medicine",
  "Spine Care",
  "Joint Replacement",
]

const TIME_SLOTS = [
  "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"
]

export function ContactSection() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [bookedSlots, setBookedSlots] = useState<string[]>([])
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    service: "",
    message: "",
  })

  useEffect(() => {
    if (formData.date) {
      fetchBookedSlots(formData.date)
      
      const channel = supabase
        .channel('bookings-realtime')
        .on(
          'postgres_changes',
          {
            event: 'INSERT',
            schema: 'public',
            table: 'bookings',
            filter: `booking_date=eq.${formData.date}`,
          },
          (payload) => {
            setBookedSlots((prev) => [...prev, payload.new.booking_time])
          }
        )
        .subscribe()

      return () => {
        supabase.removeChannel(channel)
      }
    }
  }, [formData.date])

  const fetchBookedSlots = async (date: string) => {
    const { data, error } = await supabase
      .from('bookings')
      .select('booking_time')
      .eq('booking_date', date)

    if (error) {
      console.error('Error fetching slots:', error)
      return
    }

    if (data) {
      setBookedSlots(data.map(b => b.booking_time))
    }
  }

  const handleBooking = async (type: 'whatsapp' | 'email') => {
    // Validate form
    if (!formData.firstName || !formData.phone || !formData.date || !formData.time || !formData.service) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    try {
      // Save to Supabase (optional but good for records)
      await supabase.from('bookings').insert([
        {
          patient_name: `${formData.firstName} ${formData.lastName}`.trim(),
          patient_email: formData.email,
          patient_phone: formData.phone,
          service: formData.service,
          booking_date: formData.date,
          booking_time: formData.time,
          message: formData.message,
        },
      ])

      const message = `New Appointment Request:
Name: ${formData.firstName} ${formData.lastName}
Service: ${formData.service}
Email: ${formData.email}
Phone: ${formData.phone}
Date: ${formData.date}
Time: ${formData.time}
Message: ${formData.message}`

      if (type === 'whatsapp') {
        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
        window.open(whatsappUrl, "_blank")
      } else {
        const mailtoUrl = `mailto:${EMAIL_ADDRESS}?subject=Appointment Request: ${formData.firstName}&body=${encodeURIComponent(message)}`
        window.location.href = mailtoUrl
      }

      toast({
        title: "Redirecting...",
        description: `Opening ${type === 'whatsapp' ? 'WhatsApp' : 'Email'} for confirmation.`,
      })

      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        date: "",
        time: "",
        service: "",
        message: "",
      })
    } catch (error: any) {
      toast({
        title: "Notice",
        description: "Booking redirected, but record could not be saved locally.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const openMap = () => {
    window.open("https://maps.google.com/?q=Jindal+Hospital+Hisar", "_blank")
  }

    const containerVariants = {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0.15,
          delayChildren: 0.3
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
      <section id="contact" className="py-8 md:py-24 px-4 bg-white overflow-hidden">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="text-center mb-8 md:mb-20"
          >
            <motion.span variants={itemVariants} className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-xs font-bold tracking-widest uppercase mb-6">
              Contact & Bookings
            </motion.span>
            <motion.h2 variants={itemVariants} className="text-3xl md:text-6xl font-bold text-slate-900 tracking-tight mb-4">
              Schedule Your <br />
              <span className="text-slate-400">Consultation.</span>
            </motion.h2>
            <motion.p variants={itemVariants} className="text-sm md:text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed px-4">
              Take the first step towards better orthopedic health with expert care from Dr. Sahil Girdhar.
            </motion.p>
          </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 md:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-5 md:p-8 shadow-lg rounded-2xl md:rounded-3xl">
              <h3 className="text-lg md:text-2xl font-bold mb-5 text-center md:text-left">Book an Appointment</h3>
                <form onSubmit={(e) => e.preventDefault()} className="space-y-4 md:space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                    <div>
                      <label className="block text-xs md:text-sm font-medium mb-1.5 md:mb-2">First Name *</label>
                      <Input
                        placeholder="John"
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        className="h-10 md:h-12 text-sm md:text-base"
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                    <div>
                      <label className="block text-xs md:text-sm font-medium mb-1.5 md:mb-2">Last Name</label>
                      <Input
                        placeholder="Doe"
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        className="h-10 md:h-12 text-sm md:text-base"
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                    <div>
                      <label className="block text-xs md:text-sm font-medium mb-1.5 md:mb-2">Email</label>
                      <Input
                        type="email"
                        placeholder="john.doe@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="h-10 md:h-12 text-sm md:text-base"
                        disabled={isSubmitting}
                      />
                    </div>
                    <div>
                      <label className="block text-xs md:text-sm font-medium mb-1.5 md:mb-2">Phone *</label>
                      <Input
                        type="tel"
                        placeholder="+91 9876543210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="h-10 md:h-12 text-sm md:text-base"
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs md:text-sm font-medium mb-1.5 md:mb-2">Select Service *</label>
                    <Select
                      value={formData.service}
                      onValueChange={(value) => setFormData({ ...formData, service: value })}
                      disabled={isSubmitting}
                    >
                      <SelectTrigger className="h-10 md:h-12 text-sm md:text-base">
                        <SelectValue placeholder="Choose a service" />
                      </SelectTrigger>
                      <SelectContent>
                        {SERVICES.map((service) => (
                          <SelectItem key={service} value={service}>
                            {service}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                    <div>
                      <label className="block text-xs md:text-sm font-medium mb-1.5 md:mb-2">Preferred Date *</label>
                      <Input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="h-10 md:h-12 text-sm md:text-base"
                        required
                        disabled={isSubmitting}
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                    <div>
                      <label className="block text-xs md:text-sm font-medium mb-1.5 md:mb-2">Preferred Time *</label>
                      <Select
                        value={formData.time}
                        onValueChange={(value) => setFormData({ ...formData, time: value })}
                        disabled={!formData.date || isSubmitting}
                      >
                        <SelectTrigger className="h-10 md:h-12 text-sm md:text-base">
                          <SelectValue placeholder={formData.date ? "Select time" : "Select date first"} />
                        </SelectTrigger>
                        <SelectContent>
                          {TIME_SLOTS.map((time) => {
                            const isBooked = bookedSlots.includes(time);
                            return (
                              <SelectItem 
                                key={time} 
                                value={time} 
                                disabled={isBooked}
                                className={isBooked ? "opacity-50 line-through text-xs md:text-sm" : "text-xs md:text-sm"}
                              >
                                {time} {isBooked && "(Booked)"}
                              </SelectItem>
                            );
                          })}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs md:text-sm font-medium mb-1.5 md:mb-2">Message</label>
                    <Textarea
                      placeholder="Please describe your condition..."
                      rows={2}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="resize-none text-sm md:text-base min-h-[60px]"
                      disabled={isSubmitting}
                    />
                  </div>

                  <div className="pt-2">
                    <Button
                      type="button"
                      disabled={isSubmitting}
                      onClick={() => handleBooking('whatsapp')}
                      className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white h-12 md:h-14 text-sm md:text-lg shadow-lg transition-all hover:scale-[1.02] font-bold rounded-xl"
                    >
                      {isSubmitting ? (
                        <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                      ) : (
                        <MessageSquare className="mr-2 w-4 h-4 md:w-5 md:h-5" />
                      )}
                      Book Appointment via WhatsApp
                    </Button>
                  </div>
                </form>

            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4 md:space-y-8"
          >
            {/* Contact Cards */}
            <div className="grid gap-3 md:gap-4">
              <motion.div
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card
                  onClick={openMap}
                  className="p-4 md:p-6 flex items-start gap-4 hover:shadow-lg transition-shadow cursor-pointer active:shadow-xl rounded-xl md:rounded-2xl"
                >
                  <div className="w-10 h-10 md:w-14 md:h-14 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-0.5 md:mb-1 text-sm md:text-lg">Address</h4>
                      <p className="text-xs md:text-base text-muted-foreground">
                        Jindal Hospital Hisar
                        <br />
                        Haryana
                      </p>
                  </div>
                </Card>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <a href={`tel:+${WHATSAPP_NUMBER}`}>
                  <Card className="p-4 md:p-6 flex items-start gap-4 hover:shadow-lg transition-shadow cursor-pointer active:shadow-xl rounded-xl md:rounded-2xl">
                    <div className="w-10 h-10 md:w-14 md:h-14 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 md:w-6 md:h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-0.5 md:mb-1 text-sm md:text-lg">Phone</h4>
                      <p className="text-xs md:text-base text-muted-foreground">+{WHATSAPP_NUMBER}</p>
                    </div>
                  </Card>
                </a>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <a href={`mailto:${EMAIL_ADDRESS}`}>
                  <Card className="p-4 md:p-6 flex items-start gap-4 hover:shadow-lg transition-shadow cursor-pointer active:shadow-xl rounded-xl md:rounded-2xl">
                    <div className="w-10 h-10 md:w-14 md:h-14 rounded-lg bg-gradient-to-br from-blue-500 to-emerald-600 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 md:w-6 md:h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-0.5 md:mb-1 text-sm md:text-lg">Email</h4>
                      <p className="text-xs md:text-base text-muted-foreground break-all">{EMAIL_ADDRESS}</p>
                    </div>
                  </Card>
                </a>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02, x: 5 }} transition={{ type: "spring", stiffness: 300 }}>
                <Card className="p-4 md:p-6 flex items-start gap-4 hover:shadow-lg transition-shadow rounded-xl md:rounded-2xl">
                  <div className="w-10 h-10 md:w-14 md:h-14 rounded-lg bg-gradient-to-br from-emerald-600 to-blue-600 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-0.5 md:mb-1 text-sm md:text-lg">Office Hours</h4>
                    <p className="text-xs md:text-base text-muted-foreground">
                      Tuesday, Wednesday, Friday, Saturday (NCJIMS)
                      <br />
                      Mon-Sat: 9:00 AM - 6:00 PM
                      <br />
                      <span className="text-emerald-600 font-semibold">Emergency: 24/7</span>
                    </p>
                  </div>
                </Card>
              </motion.div>
            </div>

            <motion.div
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Card onClick={openMap} className="overflow-hidden h-32 md:h-64 relative group cursor-pointer rounded-xl md:rounded-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-emerald-500/20 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-10 h-10 md:w-16 md:h-16 mx-auto mb-2 md:mb-4 text-blue-600 group-hover:scale-110 transition-transform" />
                    <p className="text-sm md:text-lg font-semibold">View on Map</p>
                    <p className="text-[10px] md:text-sm text-muted-foreground mt-1 md:mt-2">Tap to open in Google Maps</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
