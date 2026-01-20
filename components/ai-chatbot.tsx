"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageCircle, X, Send, Bot, User, Phone, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { WHATSAPP_NUMBER } from "@/lib/constants"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  isTyping?: boolean
  showWhatsApp?: boolean
}

const suggestionButtons = [
  { label: "Book Appointment", query: "How can I book an appointment?" },
  { label: "Treatments", query: "What treatments do you offer?" },
  { label: "Knee Pain", query: "I have knee pain, can you help?" },
  { label: "Location", query: "Where is the clinic located?" },
  { label: "Dr. Sahil's Experience", query: "Tell me about Dr. Sahil's experience" },
  { label: "Joint Replacement", query: "What is joint replacement surgery?" },
]

const knowledgeBase = {
  name: "Dr. Sahil Girdhar",
  qualifications: "MBBS, MS Orthopaedics, DNB Orthopaedics",
  specializations: [
    "Joint Replacement (Knee, Hip, Shoulder, Elbow)",
    "Arthroscopy (Knee, Shoulder)",
    "Trauma & Complex Fractures",
    "Spine Disorders",
    "Sports Injuries",
    "Pediatric Orthopaedics",
    "Orthopaedic Oncology",
    "Minimally Invasive & Robotic Surgery",
  ],
    experience: {
      current: "Senior Resident – Jindal Hospital Hisar",
      past: "Associate Consultant – Guru Jambeshwar Multispeciality Hospital, Agroha",
    },
    expertise: [
      "Robotic & conventional knee replacement",
      "Total hip arthroplasty (MIS & conventional)",
      "Unicompartmental & revision surgeries",
      "Arthroscopic procedures",
      "Infection control protocols (<1%)",
    ],
    contact: {
      phone: "+91 9034442073",
      email: "Sahilgirdhar1231@gmail.com",
      location: "Jindal Hospital Hisar, Haryana",
    },
}

const responses: Record<string, string[]> = {
  greeting: [
    `Hello! I'm the AI assistant for ${knowledgeBase.name}, a skilled orthopedic surgeon. How can I help you today?`,
    `Welcome! I'm here to assist you with information about ${knowledgeBase.name}'s orthopedic services. What would you like to know?`,
    `Hi there! I'm the virtual assistant for Dr. Sahil Girdhar's clinic. Feel free to ask me anything about our orthopedic care services.`,
    `Good to see you! I'm Dr. Sahil's digital assistant. Whether you need information about treatments or want to book an appointment, I'm here to help!`,
    `Namaste! Welcome to Dr. Sahil Girdhar's orthopedic clinic. How may I assist you with your bone and joint health today?`,
  ],
  qualifications: [
    `${knowledgeBase.name} holds impressive qualifications: ${knowledgeBase.qualifications}. He has trained extensively in advanced orthopedic procedures and continues to stay updated with the latest medical advancements.`,
    `Dr. Sahil Girdhar is highly qualified with ${knowledgeBase.qualifications}. His rigorous training ensures patients receive world-class orthopedic care.`,
    `With ${knowledgeBase.qualifications}, Dr. Sahil has undergone comprehensive training in orthopedic surgery. He regularly attends conferences and workshops to bring the best care to his patients.`,
    `Dr. Sahil's credentials include ${knowledgeBase.qualifications}. He's committed to excellence and has trained at premier institutions across India.`,
  ],
  specializations: [
    `Dr. Sahil specializes in: ${knowledgeBase.specializations.slice(0, 4).join(", ")}, and more. Each specialization is backed by years of training and successful procedures.`,
    `Our practice covers a wide range of orthopedic services including ${knowledgeBase.specializations.join(", ")}. Would you like details about any specific treatment?`,
    `Dr. Sahil offers comprehensive orthopedic care including joint replacements, arthroscopic surgeries, spine treatments, and sports injury management. His expertise spans both adult and pediatric orthopedics.`,
    `From knee replacements to spine surgery, Dr. Sahil handles it all! He specializes in ${knowledgeBase.specializations.slice(0, 3).join(", ")}, plus many more advanced procedures.`,
  ],
  joint_replacement: [
    `Dr. Sahil is an expert in joint replacement surgery, including knee, hip, shoulder, and elbow replacements. He uses both robotic and conventional techniques to ensure precision and faster recovery.`,
    `Joint replacement is one of Dr. Sahil's core specialties. He performs minimally invasive procedures that result in less pain, smaller incisions, and quicker rehabilitation.`,
    `Looking for joint replacement? Dr. Sahil has performed hundreds of successful surgeries. He offers total, partial, and revision joint replacements with excellent outcomes and low infection rates.`,
    `Dr. Sahil's joint replacement surgeries are known for precision and quick recovery. Using advanced techniques like robotic-assisted surgery, he ensures optimal implant positioning for long-lasting results.`,
    `Whether it's your knee, hip, shoulder, or elbow - Dr. Sahil provides comprehensive joint replacement solutions. Many patients walk within 24 hours of surgery!`,
  ],
  knee: [
    `For knee-related issues, Dr. Sahil offers comprehensive care including total knee replacement, unicompartmental (partial) knee replacement, arthroscopic surgery, and ACL reconstruction. He uses advanced robotic-assisted techniques for enhanced precision.`,
    `Dr. Sahil has extensive experience with knee surgeries. Whether it's arthritis, ligament injuries, or sports-related damage, he provides personalized treatment plans for optimal outcomes.`,
    `Knee problems? Dr. Sahil can help! He treats everything from mild arthritis to complex ligament injuries. Options include physiotherapy, injections, arthroscopy, or knee replacement based on your condition.`,
    `Dr. Sahil specializes in all knee conditions - ACL/PCL tears, meniscus injuries, arthritis, and more. He believes in exhausting non-surgical options before recommending surgery.`,
    `Your knee health matters! Dr. Sahil offers a full spectrum of knee treatments. From PRP therapy to total knee replacement, he'll find the right solution for your needs.`,
  ],
  hip: [
    `Dr. Sahil performs total hip arthroplasty using both minimally invasive (MIS) and conventional approaches. His expertise ensures reduced hospital stays and faster return to normal activities.`,
    `Hip replacement surgery by Dr. Sahil focuses on restoring mobility and eliminating pain. He carefully evaluates each patient to determine the best surgical approach.`,
    `Hip pain limiting your life? Dr. Sahil offers complete hip care including total hip replacement, hip resurfacing, and revision surgeries. Most patients are walking the day after surgery!`,
    `Dr. Sahil's hip replacement patients often return to an active lifestyle within weeks. He uses modern implants and techniques that can last 20+ years.`,
  ],
  sports: [
    `Sports injuries are a key focus area. Dr. Sahil treats ACL tears, meniscus injuries, rotator cuff problems, and other athletic injuries using advanced arthroscopic techniques.`,
    `As a member of the Sports Injury Research Society, Dr. Sahil stays at the forefront of sports medicine. He helps athletes return to their sport safely and efficiently.`,
    `Athletes trust Dr. Sahil for sports injuries! Whether you're a cricketer, footballer, or weekend warrior, he provides specialized care for ligament tears, fractures, and overuse injuries.`,
    `Got a sports injury? Dr. Sahil understands the athlete's mindset. He focuses on getting you back in the game with minimally invasive treatments and structured rehabilitation.`,
    `From ACL reconstruction to shoulder repairs, Dr. Sahil helps athletes of all levels. He's treated professional sportspersons and passionate amateurs alike.`,
  ],
  spine: [
    `Dr. Sahil handles various spine disorders with expertise in advanced MIS spine endoscopy. He treats conditions like disc herniation, spinal stenosis, and degenerative spine diseases.`,
    `For spine-related concerns, Dr. Sahil offers both surgical and non-surgical treatment options. His minimally invasive approaches minimize recovery time.`,
    `Back pain bothering you? Dr. Sahil provides comprehensive spine care including treatment for slipped discs, sciatica, spinal stenosis, and more. Many cases improve with conservative treatment!`,
    `Dr. Sahil's spine treatments range from physiotherapy and injections to advanced endoscopic spine surgery. He'll thoroughly diagnose your condition before recommending any procedure.`,
  ],
  appointment: [
    `You can book an appointment by calling ${knowledgeBase.contact.phone} or emailing ${knowledgeBase.contact.email}. You can also use the contact form on this website. We're available 24/7 for emergencies!`,
    `To schedule a consultation, reach out via phone at ${knowledgeBase.contact.phone} or scroll down to our contact section. Dr. Sahil's team will assist you promptly.`,
    `Ready to book? Simply call ${knowledgeBase.contact.phone} or fill out the appointment form below. Morning and evening slots are available to suit your schedule!`,
    `Booking is easy! Reach us at ${knowledgeBase.contact.phone} or send a WhatsApp message. You can also email ${knowledgeBase.contact.email}. We typically respond within an hour!`,
    `Let's get you scheduled! Call ${knowledgeBase.contact.phone} directly, or use the contact form on this page. Dr. Sahil sees patients 6 days a week with flexible timings.`,
  ],
  location: [
    `Dr. Sahil practices at ${knowledgeBase.contact.location}. The clinic is equipped with modern facilities for comprehensive orthopedic care.`,
    `You can find us at ${knowledgeBase.contact.location}. We offer convenient appointment times and emergency services.`,
    `Visit us at ${knowledgeBase.contact.location}. The facility has state-of-the-art equipment for diagnostics and treatment. Ample parking is available!`,
    `Looking for directions? Dr. Sahil's clinic is at ${knowledgeBase.contact.location}. You can click on the map in our contact section for navigation.`,
  ],
  experience: [
    `Dr. Sahil is currently working as ${knowledgeBase.experience.current}. Previously, he served as ${knowledgeBase.experience.past}. His hands-on experience covers thousands of successful procedures.`,
    `With positions at renowned institutions, Dr. Sahil brings wealth of experience. He's performed numerous complex surgeries with excellent outcomes.`,
    `Dr. Sahil's journey includes ${knowledgeBase.experience.current} and earlier roles at prestigious hospitals. He has completed multiple fellowships in joint replacement and arthroscopy.`,
    `Experience speaks! Dr. Sahil has worked at top hospitals and currently serves as ${knowledgeBase.experience.current}. He's handled complex trauma cases and performed thousands of surgeries.`,
  ],
  pain: [
    `I understand you're experiencing pain. Dr. Sahil can help diagnose the cause and provide effective treatment. Would you like to book a consultation? Call ${knowledgeBase.contact.phone}.`,
    `Pain shouldn't be ignored! Dr. Sahil specializes in diagnosing and treating musculoskeletal pain. He'll recommend the best treatment after a thorough examination.`,
    `Sorry to hear about your pain. The good news is Dr. Sahil has helped thousands of patients find relief. Contact us at ${knowledgeBase.contact.phone} to schedule an evaluation.`,
    `Managing pain is Dr. Sahil's priority. Whether it's joint pain, back pain, or injury-related discomfort, he offers both conservative and surgical solutions. Book an appointment to get started!`,
  ],
  cost: [
    `Treatment costs vary based on the procedure and individual case. For accurate pricing, please contact our clinic at ${knowledgeBase.contact.phone}. We work with major insurance providers and offer payment plans.`,
    `We believe quality healthcare should be accessible. Contact us at ${knowledgeBase.contact.phone} for detailed cost information. We accept most health insurance and can discuss payment options.`,
    `For cost details, please call ${knowledgeBase.contact.phone}. Dr. Sahil's team will provide a complete breakdown after understanding your specific needs. Insurance claims assistance is available.`,
  ],
  default: [
    `Thank you for your question. For detailed medical advice, I recommend scheduling a consultation with Dr. Sahil at ${knowledgeBase.contact.phone}. He can provide personalized guidance based on your specific condition.`,
    `That's a great question. To give you the most accurate information for your situation, it would be best to consult directly with Dr. Sahil. Would you like help booking an appointment?`,
    `I appreciate your inquiry. While I can provide general information, Dr. Sahil can offer expert advice tailored to your needs. Contact us at ${knowledgeBase.contact.phone} to schedule a visit.`,
    `I want to make sure you get the best guidance. For this specific query, speaking with Dr. Sahil directly would be most helpful. Should I share how to book an appointment?`,
    `Great question! This deserves a detailed answer from Dr. Sahil himself. His team is available at ${knowledgeBase.contact.phone} to schedule your consultation.`,
  ],
}

function getResponse(message: string, conversationHistory: string[]): string {
  const lowerMessage = message.toLowerCase()
  let category = "default"

  if (lowerMessage.match(/hi|hello|hey|good morning|good evening|namaste/)) {
    category = "greeting"
  } else if (lowerMessage.match(/qualification|degree|education|study|trained|mbbs|ms |dnb/)) {
    category = "qualifications"
  } else if (lowerMessage.match(/special|treat|service|offer|what do you do|what can/)) {
    category = "specializations"
  } else if (lowerMessage.match(/joint replacement|arthroplasty|replace/)) {
    category = "joint_replacement"
  } else if (lowerMessage.match(/knee|acl|meniscus|ligament|pcl/)) {
    category = "knee"
  } else if (lowerMessage.match(/hip|pelvis|femur/)) {
    category = "hip"
  } else if (lowerMessage.match(/sport|athlete|injury|tennis|cricket|football|gym|running/)) {
    category = "sports"
  } else if (lowerMessage.match(/spine|back|disc|vertebra|sciatica|lumbar/)) {
    category = "spine"
  } else if (lowerMessage.match(/appointment|book|schedule|visit|consult|meet|slot/)) {
    category = "appointment"
  } else if (lowerMessage.match(/where|location|address|clinic|hospital|find|direction/)) {
    category = "location"
  } else if (lowerMessage.match(/experience|work|career|position|year/)) {
    category = "experience"
  } else if (lowerMessage.match(/pain|hurt|ache|sore|discomfort/)) {
    category = "pain"
  } else if (lowerMessage.match(/cost|price|fee|charge|expensive|afford|insurance/)) {
    category = "cost"
  }

  const categoryResponses = responses[category]
  const unusedResponses = categoryResponses.filter((response) => !conversationHistory.includes(response))
  const availableResponses = unusedResponses.length > 0 ? unusedResponses : categoryResponses
  return availableResponses[Math.floor(Math.random() * availableResponses.length)]
}

export function AIChatbot({ 
  isOpen: externalIsOpen, 
  onOpenChange,
  hideFloatingButtons = false 
}: { 
  isOpen?: boolean, 
  onOpenChange?: (open: boolean) => void,
  hideFloatingButtons?: boolean
}) {
  const [internalIsOpen, setInternalIsOpen] = useState(false)
  
  const isOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen
  const setIsOpen = (open: boolean) => {
    if (onOpenChange) {
      onOpenChange(open)
    } else {
      setInternalIsOpen(open)
    }
  }

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: `Hello! I'm Dr. Sahil Girdhar's AI assistant. I can help you with information about orthopedic treatments, appointments, and more. How can I assist you today?`,
    },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [usedResponses, setUsedResponses] = useState<string[]>([])
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const simulateTyping = (response: string, messageId: string) => {
    setIsTyping(true)
    let currentIndex = 0
    const typingSpeed = 15

    const typeChar = () => {
      if (currentIndex < response.length) {
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === messageId ? { ...msg, content: response.slice(0, currentIndex + 1), isTyping: true } : msg,
          ),
        )
        currentIndex++
        setTimeout(typeChar, typingSpeed)
      } else {
        setMessages((prev) => prev.map((msg) => (msg.id === messageId ? { ...msg, isTyping: false } : msg)))
        setIsTyping(false)
      }
    }

    typeChar()
  }

  const handleSend = (customMessage?: string) => {
    const messageToSend = customMessage || input.trim()
    if (!messageToSend || isTyping) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: messageToSend,
    }

    const assistantMessageId = (Date.now() + 1).toString()
    const assistantMessage: Message = {
      id: assistantMessageId,
      role: "assistant",
      content: "",
      isTyping: true,
    }

    setMessages((prev) => [...prev, userMessage, assistantMessage])
    setInput("")

    const response = getResponse(messageToSend, usedResponses)
    setUsedResponses((prev) => [...prev, response])

    const needsWhatsApp = messageToSend.toLowerCase().match(/appointment|book|schedule|consult|meet|slot|help|pain|doctor|contact/)

    setTimeout(() => {
      simulateTyping(response, assistantMessageId)
      if (needsWhatsApp) {
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantMessageId ? { ...msg, showWhatsApp: true } : msg
          )
        )
      }
    }, 500)
  }

  const openWhatsAppWithContext = (contextMessage: string) => {
    const aiIntro = "Hi Dr. Sahil, I was chatting with your AI assistant about my orthopedic concerns. \n\n"
    const summary = `Based on our conversation: "${contextMessage}"\n\n`
    const ending = "I would like to proceed with a consultation."
    const msg = encodeURIComponent(aiIntro + summary + ending)
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank")
  }

  const handleSuggestionClick = (query: string) => {
    handleSend(query)
  }

  return (
    <div className="fixed bottom-0 right-0 z-[110] pointer-events-none p-4 sm:p-6">
      <div className="flex flex-col items-end gap-3 sm:gap-4 pointer-events-none">
        {/* Floating Actions Group */}
        {!hideFloatingButtons && (
          <AnimatePresence>
            {!isOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.8 }}
                  className="hidden sm:flex flex-col gap-3 sm:gap-4 pointer-events-auto"
                >
                {/* WhatsApp Button */}
                <a 
                  href="https://wa.me/919034442073" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group relative"
                >
                  <Button
                    size="icon"
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-full shadow-2xl bg-[#25D366] hover:bg-[#128C7E] active:scale-95 sm:hover:scale-110 transition-all border-none"
                  >
                    <svg viewBox="0 0 24 24" className="w-6 h-6 sm:w-7 sm:h-7 fill-white" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                  </Button>
                  <span className="hidden sm:block absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-background/95 backdrop-blur shadow-xl border px-3 py-1.5 rounded-full text-[13px] font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                    WhatsApp Us
                  </span>
                </a>

                {/* Phone Button */}
                <a href="tel:+919034442073" className="group relative">
                  <Button
                    size="icon"
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-full shadow-2xl bg-gradient-to-tr from-blue-600 to-blue-500 active:scale-95 sm:hover:scale-110 transition-all border-none"
                  >
                    <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </Button>
                  <span className="hidden sm:block absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-background/95 backdrop-blur shadow-xl border px-3 py-1.5 rounded-full text-[13px] font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                    Call Now
                  </span>
                </a>

                {/* Chat Toggle Button */}
                <button
                  onClick={() => setIsOpen(true)}
                  className="group relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-emerald-600 to-emerald-500 text-white shadow-2xl flex items-center justify-center active:scale-95 sm:hover:scale-110 transition-transform pointer-events-auto"
                  aria-label="Open chat"
                >
                  <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
                  <span className="hidden sm:block absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-background/95 backdrop-blur shadow-xl border px-3 py-1.5 rounded-full text-[13px] font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                    AI Chat Assistant
                  </span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        )}

        {/* Chat Window */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 100, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 100, scale: 0.9 }}
              transition={{ type: "spring", damping: 25 }}
              className="fixed inset-0 sm:relative sm:inset-auto w-full h-full sm:w-96 sm:h-[550px] bg-background sm:border sm:border-border sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden pointer-events-auto"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-600 to-emerald-600 p-4 sm:p-5 flex items-center justify-between shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <Bot className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Dr. Sahil's Assistant</h3>
                    <p className="text-xs text-white/80">AI-Powered Support</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-full hover:bg-white/20 transition-colors"
                  aria-label="Close chat"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/30">
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        message.role === "user"
                          ? "bg-blue-600 text-white"
                          : "bg-gradient-to-r from-blue-600 to-emerald-600 text-white"
                      }`}
                    >
                      {message.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                    </div>
                      <div
                        className={`max-w-[75%] p-3 rounded-2xl text-sm leading-relaxed ${
                          message.role === "user"
                            ? "bg-blue-600 text-white rounded-tr-sm"
                            : "bg-background border border-border rounded-tl-sm"
                        }`}
                      >
                        {message.content}
                        {message.isTyping && message.content && (
                          <span className="inline-block w-1 h-4 ml-1 bg-current animate-pulse" />
                        )}
                        {!message.isTyping && message.showWhatsApp && (
                          <div className="mt-3 pt-3 border-t border-border">
                            <Button
                              size="sm"
                              onClick={() => openWhatsAppWithContext(message.content)}
                              className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white text-[11px] h-8 font-bold"
                            >
                              <MessageSquare className="w-3 h-3 mr-1.5" />
                              Continue on WhatsApp
                            </Button>
                          </div>
                        )}
                      </div>
                  </motion.div>
                ))}

                {isTyping && messages[messages.length - 1]?.content === "" && (
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-600 to-emerald-600 flex items-center justify-center">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div className="bg-background border border-border rounded-2xl rounded-tl-sm p-3">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                        <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:0.1s]" />
                        <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:0.2s]" />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Suggestions */}
              <div className="px-4 pt-2 pb-1 bg-background border-t border-border">
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                  {suggestionButtons.map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSuggestionClick(suggestion.query)}
                      disabled={isTyping}
                      className="px-3 py-1.5 text-xs whitespace-nowrap bg-muted hover:bg-muted/80 rounded-full text-muted-foreground hover:text-foreground transition-all disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
                    >
                      {suggestion.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input */}
              <div className="px-4 pb-4 bg-background">
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    handleSend()
                  }}
                  className="flex gap-2"
                >
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your question..."
                    className="flex-1 rounded-full px-4 h-12 text-base"
                    disabled={isTyping}
                  />
                  <Button
                    type="submit"
                    size="icon"
                    disabled={!input.trim() || isTyping}
                    className="rounded-full w-12 h-12 bg-gradient-to-r from-blue-600 to-emerald-600 hover:opacity-90"
                  >
                    <Send className="w-5 h-5" />
                  </Button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
