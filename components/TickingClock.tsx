'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface TickingClockProps {
  timezone: string
  className?: string
}

export default function TickingClock({ timezone, className = '' }: TickingClockProps) {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  const timeString = time.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZone: timezone,
    hour12: true
  })

  const [hours, minutes, seconds] = timeString.split(':')
  const [sec, period] = seconds.split(' ')

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <span className="text-2xl">🕐</span>
      <div className="flex items-center font-mono">
        <span className="text-xl font-bold">{hours}</span>
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="text-xl font-bold mx-0.5"
        >
          :
        </motion.span>
        <span className="text-xl font-bold">{minutes}</span>
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="text-xl font-bold mx-0.5"
        >
          :
        </motion.span>
        <AnimatePresence mode="wait">
          <motion.span
            key={sec}
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="text-xl font-bold"
          >
            {sec}
          </motion.span>
        </AnimatePresence>
        <span className="text-sm ml-1 opacity-70">{period}</span>
      </div>
    </div>
  )
}
