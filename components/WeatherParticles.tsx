'use client'

import { motion } from 'framer-motion'

interface WeatherParticlesProps {
  weatherCode: number
  isDay: boolean
}

export default function WeatherParticles({ weatherCode, isDay }: WeatherParticlesProps) {
  // Rain codes
  const isRaining = [51,53,55,56,57,61,63,65,66,67,80,81,82].includes(weatherCode)
  
  // Snow codes
  const isSnowing = [71,73,75,77,85,86].includes(weatherCode)
  
  // Thunderstorm codes
  const hasThunder = [95,96,99].includes(weatherCode)

  if (!isRaining && !isSnowing && !hasThunder) return null

  const rainDrops = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 2,
    duration: 0.5 + Math.random() * 0.5
  }))

  const snowFlakes = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 3,
    duration: 3 + Math.random() * 2
  }))

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Rain Effect */}
      {isRaining && rainDrops.map((drop) => (
        <motion.div
          key={`rain-${drop.id}`}
          initial={{ y: '-10vh', opacity: 0 }}
          animate={{ y: '110vh', opacity: [0, 1, 0] }}
          transition={{
            duration: drop.duration,
            delay: drop.delay,
            repeat: Infinity,
            ease: 'linear'
          }}
          style={{ left: drop.left }}
          className="absolute w-0.5 h-8 bg-gradient-to-b from-transparent via-blue-300 to-transparent"
        />
      ))}

      {/* Snow Effect */}
      {isSnowing && snowFlakes.map((flake) => (
        <motion.div
          key={`snow-${flake.id}`}
          initial={{ y: '-10vh', x: 0, rotate: 0 }}
          animate={{
            y: '110vh',
            x: [0, 50, -50, 0],
            rotate: [0, 360],
            opacity: [0, 1, 1, 0]
          }}
          transition={{
            duration: flake.duration,
            delay: flake.delay,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          style={{ left: flake.left }}
          className="absolute w-2 h-2 bg-white rounded-full"
        />
      ))}

      {/* Lightning Flash Effect */}
      {hasThunder && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0, 1, 0] }}
          transition={{
            duration: 0.3,
            delay: 3,
            repeat: Infinity,
            repeatDelay: 5
          }}
          className="absolute inset-0 bg-white"
        />
      )}
    </div>
  )
}
