'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

type Season = 'spring' | 'summer' | 'autumn' | 'winter'

interface CinematicWeatherBackgroundProps {
  weatherCode: number
  isDay: boolean
  season: Season
  temperature?: number
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  opacity: number
  rotation?: number
  rotationSpeed?: number
  layer: number
}

export default function CinematicWeatherBackground({
  weatherCode,
  isDay,
  season,
  temperature = 20
}: CinematicWeatherBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particles = useRef<Particle[]>([])
  const animationFrameId = useRef<number>()

  // Weather state detection
  const isClear = weatherCode === 0 || weatherCode === 1
  const isPartlyCloudy = weatherCode === 2
  const isOvercast = weatherCode === 3
  const isFoggy = [45, 48].includes(weatherCode)
  const isLightRain = [51, 53, 61, 80].includes(weatherCode)
  const isModerateRain = [55, 63, 81].includes(weatherCode)
  const isHeavyRain = [65, 82].includes(weatherCode)
  const isRaining = isLightRain || isModerateRain || isHeavyRain
  const isLightSnow = [71, 85].includes(weatherCode)
  const isModerateSnow = [73].includes(weatherCode)
  const isHeavySnow = [75, 77, 86].includes(weatherCode)
  const isSnowing = isLightSnow || isModerateSnow || isHeavySnow
  const isThunderstorm = [95, 96, 99].includes(weatherCode)

  // Season color palettes
  const getSeasonPalette = () => {
    const palettes = {
      spring: {
        day: ['#87CEEB', '#98D8E8', '#B0E0E6'],
        night: ['#1a1a2e', '#16213e', '#0f3460'],
        ambient: '#FFB6C1'
      },
      summer: {
        day: ['#4A90E2', '#67B6FF', '#87CEEB'],
        night: ['#0a0e27', '#1a1a3e', '#2e2e5e'],
        ambient: '#FFD700'
      },
      autumn: {
        day: ['#CD853F', '#DEB887', '#F4A460'],
        night: ['#2c1810', '#3d2817', '#4a3520'],
        ambient: '#FF8C00'
      },
      winter: {
        day: ['#B0C4DE', '#D3E4F0', '#E6F2FF'],
        night: ['#0d1b2a', '#1b263b', '#2d3e50'],
        ambient: '#E0F7FA'
      }
    }
    return palettes[season]
  }

  const palette = getSeasonPalette()

  // Initialize particles based on weather
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Particle count based on weather intensity
    let particleCount = 0
    if (isHeavyRain) particleCount = 2000
    else if (isModerateRain) particleCount = 1000
    else if (isLightRain) particleCount = 500
    else if (isHeavySnow) particleCount = 1500
    else if (isModerateSnow) particleCount = 800
    else if (isLightSnow) particleCount = 400
    else if (season === 'spring' && isClear) particleCount = 100 // petals
    else if (season === 'autumn' && isClear) particleCount = 150 // leaves

    // Initialize particle pool
    particles.current = Array.from({ length: particleCount }, () => 
      createParticle(canvas.width, canvas.height)
    )

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      particles.current.forEach(particle => {
        updateParticle(particle, canvas.width, canvas.height)
        drawParticle(ctx, particle)
      })

      animationFrameId.current = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('resize', resize)
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current)
      }
    }
  }, [weatherCode, season, isDay])

  const createParticle = (width: number, height: number): Particle => {
    const layer = Math.floor(Math.random() * 3) // 0=back, 1=mid, 2=front
    const layerSpeed = layer === 0 ? 0.5 : layer === 1 ? 1 : 1.5

    if (isRaining) {
      return {
        x: Math.random() * width,
        y: Math.random() * height - height,
        vx: -2 * layerSpeed,
        vy: 15 * layerSpeed * (isHeavyRain ? 1.5 : isModerateRain ? 1.2 : 1),
        size: 1 + Math.random() * 2,
        opacity: 0.3 + Math.random() * 0.4,
        layer
      }
    }
    
    if (isSnowing) {
      return {
        x: Math.random() * width,
        y: Math.random() * height - height,
        vx: (Math.random() - 0.5) * 2 * layerSpeed,
        vy: 1 * layerSpeed * (isHeavySnow ? 2 : isModerateSnow ? 1.5 : 1),
        size: 2 + Math.random() * 6,
        opacity: 0.6 + Math.random() * 0.4,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 2,
        layer
      }
    }

    if (season === 'spring' && isClear) {
      // Cherry blossom petals
      return {
        x: Math.random() * width,
        y: Math.random() * height - height,
        vx: (Math.random() - 0.5) * 3,
        vy: 1 + Math.random() * 2,
        size: 4 + Math.random() * 6,
        opacity: 0.6 + Math.random() * 0.4,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 5,
        layer
      }
    }

    if (season === 'autumn' && isClear) {
      // Falling leaves
      return {
        x: Math.random() * width,
        y: Math.random() * height - height,
        vx: (Math.random() - 0.5) * 4,
        vy: 2 + Math.random() * 3,
        size: 6 + Math.random() * 10,
        opacity: 0.7 + Math.random() * 0.3,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 8,
        layer
      }
    }

    // Default particle
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: 0,
      vy: 0,
      size: 1,
      opacity: 0,
      layer: 0
    }
  }

  const updateParticle = (particle: Particle, width: number, height: number) => {
    particle.x += particle.vx
    particle.y += particle.vy

    if (particle.rotation !== undefined && particle.rotationSpeed !== undefined) {
      particle.rotation += particle.rotationSpeed
    }

    // Wobble effect for snow
    if (isSnowing) {
      particle.x += Math.sin(particle.y * 0.01) * 0.5
    }

    // Recycle particles
    if (particle.y > height + 50) {
      particle.y = -50
      particle.x = Math.random() * width
    }
    if (particle.x < -50) particle.x = width + 50
    if (particle.x > width + 50) particle.x = -50
  }

  const drawParticle = (ctx: CanvasRenderingContext2D, particle: Particle) => {
    ctx.save()
    ctx.globalAlpha = particle.opacity

    if (isRaining) {
      // Rain streaks
      const gradient = ctx.createLinearGradient(
        particle.x, 
        particle.y, 
        particle.x + particle.vx * 2, 
        particle.y + particle.vy * 2
      )
      gradient.addColorStop(0, 'rgba(174, 194, 224, 0)')
      gradient.addColorStop(1, 'rgba(174, 194, 224, 0.8)')
      ctx.strokeStyle = gradient
      ctx.lineWidth = particle.size
      ctx.beginPath()
      ctx.moveTo(particle.x, particle.y)
      ctx.lineTo(particle.x + particle.vx * 2, particle.y + particle.vy * 2)
      ctx.stroke()
    } else if (isSnowing) {
      // Snowflakes
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)'
      ctx.translate(particle.x, particle.y)
      if (particle.rotation !== undefined) {
        ctx.rotate((particle.rotation * Math.PI) / 180)
      }
      ctx.beginPath()
      ctx.arc(0, 0, particle.size, 0, Math.PI * 2)
      ctx.fill()
    } else if (season === 'spring' && isClear) {
      // Cherry blossom petals (pink)
      ctx.fillStyle = 'rgba(255, 182, 193, 0.9)'
      ctx.translate(particle.x, particle.y)
      if (particle.rotation !== undefined) {
        ctx.rotate((particle.rotation * Math.PI) / 180)
      }
      ctx.beginPath()
      ctx.ellipse(0, 0, particle.size, particle.size * 0.6, 0, 0, Math.PI * 2)
      ctx.fill()
    } else if (season === 'autumn' && isClear) {
      // Autumn leaves (orange/red/yellow)
      const colors = ['rgba(255, 140, 0, 0.9)', 'rgba(178, 34, 34, 0.9)', 'rgba(218, 165, 32, 0.9)']
      ctx.fillStyle = colors[Math.floor(Math.random() * 3)]
      ctx.translate(particle.x, particle.y)
      if (particle.rotation !== undefined) {
        ctx.rotate((particle.rotation * Math.PI) / 180)
      }
      ctx.beginPath()
      ctx.moveTo(-particle.size/2, 0)
      ctx.lineTo(0, -particle.size)
      ctx.lineTo(particle.size/2, 0)
      ctx.lineTo(0, particle.size/2)
      ctx.closePath()
      ctx.fill()
    }

    ctx.restore()
  }

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Gradient Sky Background */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="absolute inset-0"
        style={{
          background: isDay
            ? `linear-gradient(to bottom, ${palette.day[0]}, ${palette.day[1]}, ${palette.day[2]})`
            : `linear-gradient(to bottom, ${palette.night[0]}, ${palette.night[1]}, ${palette.night[2]})`
        }}
      />

      {/* Sun */}
      {isDay && isClear && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 3 }}
          className="absolute"
          style={{
            top: '15%',
            right: '20%',
            width: '150px',
            height: '150px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,255,200,1) 0%, rgba(255,220,120,0.8) 40%, rgba(255,200,100,0) 70%)',
            boxShadow: '0 0 100px 40px rgba(255,220,120,0.5)'
          }}
        />
      )}

      {/* Moon */}
      {!isDay && isClear && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 3 }}
          className="absolute"
          style={{
            top: '15%',
            right: '20%',
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(240,240,240,1) 0%, rgba(200,200,220,0.9) 50%, rgba(180,180,200,0) 70%)',
            boxShadow: '0 0 80px 30px rgba(200,200,220,0.4)'
          }}
        />
      )}

      {/* Stars (night + clear) */}
      {!isDay && isClear && (
        <div className="absolute inset-0">
          {Array.from({ length: 200 }, (_, i) => (
            <motion.div
              key={`star-${i}`}
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0.2, 1, 0.2],
                scale: [1, 1.3, 1]
              }}
              transition={{
                duration: 2 + Math.random() * 3,
                delay: Math.random() * 2,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              className="absolute bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 60}%`,
                width: `${1 + Math.random() * 2}px`,
                height: `${1 + Math.random() * 2}px`
              }}
            />
          ))}
        </div>
      )}

      {/* Cloud Layers */}
      {(isPartlyCloudy || isOvercast || isRaining || isThunderstorm) && (
        <>
          {Array.from({ length: isOvercast ? 6 : 3 }, (_, i) => (
            <motion.div
              key={`cloud-${i}`}
              initial={{ x: '-100%' }}
              animate={{ x: '100vw' }}
              transition={{
                duration: 40 + i * 10,
                repeat: Infinity,
                ease: 'linear',
                delay: i * 5
              }}
              className="absolute"
              style={{
                top: `${10 + i * 15}%`,
                filter: 'blur(20px)',
                opacity: isThunderstorm ? 0.9 : 0.6 - i * 0.1
              }}
            >
              <div
                className="rounded-full"
                style={{
                  width: `${200 + i * 50}px`,
                  height: `${80 + i * 20}px`,
                  background: isThunderstorm
                    ? 'rgba(40, 40, 50, 0.8)'
                    : isDay
                    ? 'rgba(255, 255, 255, 0.7)'
                    : 'rgba(100, 100, 120, 0.6)'
                }}
              />
            </motion.div>
          ))}
        </>
      )}

      {/* Fog Layers */}
      {isFoggy && (
        <>
          {Array.from({ length: 3 }, (_, i) => (
            <motion.div
              key={`fog-${i}`}
              initial={{ x: i % 2 === 0 ? '-50%' : '100%' }}
              animate={{ x: i % 2 === 0 ? '100%' : '-50%' }}
              transition={{
                duration: 30 + i * 10,
                repeat: Infinity,
                ease: 'linear'
              }}
              className="absolute inset-0"
              style={{
                background: `linear-gradient(90deg, transparent, rgba(200,200,200,${0.3 - i * 0.1}), transparent)`,
                filter: 'blur(30px)'
              }}
            />
          ))}
        </>
      )}

      {/* Lightning */}
      {isThunderstorm && <LightningEffect />}

      {/* Heat Shimmer (summer, hot day) */}
      {season === 'summer' && isDay && temperature > 30 && (
        <motion.div
          animate={{
            opacity: [0.1, 0.3, 0.1],
            scaleY: [1, 1.02, 1]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to top, rgba(255,200,100,0.2), transparent 50%)',
            filter: 'blur(20px)'
          }}
        />
      )}

      {/* Winter Frost Particles */}
      {season === 'winter' && !isSnowing && (
        <div className="absolute inset-0">
          {Array.from({ length: 50 }, (_, i) => (
            <motion.div
              key={`frost-${i}`}
              initial={{ y: 0, opacity: 0 }}
              animate={{
                y: [0, -20, 0],
                opacity: [0, 0.6, 0]
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                delay: Math.random() * 5,
                repeat: Infinity
              }}
              className="absolute bg-blue-100 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                bottom: `${Math.random() * 30}%`,
                width: '2px',
                height: '2px'
              }}
            />
          ))}
        </div>
      )}

      {/* Canvas for particle effects */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ mixBlendMode: 'screen' }}
      />
    </div>
  )
}

// Lightning Effect Component
function LightningEffect() {
  const [flash, setFlash] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        setFlash(true)
        setTimeout(() => setFlash(false), 100)
        setTimeout(() => {
          setFlash(true)
          setTimeout(() => setFlash(false), 80)
        }, 200)
      }
    }, 3000 + Math.random() * 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <>
      {flash && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.8, 0] }}
          transition={{ duration: 0.2 }}
          className="absolute inset-0 bg-white pointer-events-none"
        />
      )}
      {flash && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <motion.path
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: [0, 1, 0] }}
            transition={{ duration: 0.3 }}
            d={`M ${50 + Math.random() * 10}% 0 L ${45 + Math.random() * 10}% 30% L ${55 + Math.random() * 10}% 30% L ${40 + Math.random() * 10}% 60% L ${50 + Math.random() * 10}% 60% L ${35 + Math.random() * 10}% 100%`}
            stroke="rgba(255,255,200,0.9)"
            strokeWidth="3"
            fill="none"
            filter="url(#glow)"
          />
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
        </svg>
      )}
    </>
  )
}
