'use client'

import { useEffect, useState } from 'react'
import { motion, useSpring, useTransform } from 'framer-motion'

interface AnimatedCounterProps {
  value: number
  duration?: number
  decimals?: number
}

export default function AnimatedCounter({ value, duration = 1, decimals = 0 }: AnimatedCounterProps) {
  const spring = useSpring(0, { duration: duration * 1000, bounce: 0 })
  const display = useTransform(spring, (latest) => latest.toFixed(decimals))
  const [displayValue, setDisplayValue] = useState('0')

  useEffect(() => {
    spring.set(value)
    const unsubscribe = display.on('change', (latest) => setDisplayValue(latest))
    return () => unsubscribe()
  }, [value, spring, display])

  return <>{displayValue}</>
}
