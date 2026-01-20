"use client"

import { motion } from "framer-motion"

export function Logo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={`relative ${className}`}
    >
      {/* Rod of Asclepius Symbol */}
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Background Circle */}
        <circle cx="50" cy="50" r="48" fill="url(#logoGradient)" />
        <circle cx="50" cy="50" r="45" fill="white" />

        {/* Staff */}
        <motion.rect
          x="47"
          y="15"
          width="6"
          height="70"
          rx="3"
          fill="url(#staffGradient)"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        />

        {/* Snake */}
        <motion.path
          d="M 42 25 Q 35 30 42 35 Q 49 40 42 45 Q 35 50 42 55 Q 49 60 42 65 Q 35 70 42 75"
          stroke="url(#snakeGradient)"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        />

        {/* Snake Head */}
        <motion.circle
          cx="42"
          cy="23"
          r="4"
          fill="url(#snakeGradient)"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.3, delay: 1.2 }}
        />

        {/* Gradients */}
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
          <linearGradient id="staffGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
          <linearGradient id="snakeGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  )
}
