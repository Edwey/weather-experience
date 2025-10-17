'use client'

import { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

interface ParallaxBackgroundProps {
  children: React.ReactNode
  className?: string
}

export default function ParallaxBackground({ children, className = '' }: ParallaxBackgroundProps) {
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 1000], [0, -200])
  const y2 = useTransform(scrollY, [0, 1000], [0, -100])
  const y3 = useTransform(scrollY, [0, 1000], [0, -50])

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Background Layers */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-indigo-900/20"
        style={{ y: y1 }}
      />
      <motion.div
        className="absolute inset-0 bg-gradient-to-tl from-cyan-500/10 via-transparent to-pink-500/10"
        style={{ y: y2 }}
      />
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-yellow-400/5 via-transparent to-orange-400/5"
        style={{ y: y3 }}
      />

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}
