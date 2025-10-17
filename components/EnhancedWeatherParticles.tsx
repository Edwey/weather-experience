'use client'

import { motion } from 'framer-motion'
import type { Holiday } from '@/hooks/useHolidayTheme'

interface EnhancedWeatherParticlesProps {
  weatherCode: number
  isDay: boolean
  holiday?: Holiday
  lat?: number // used to infer hemisphere for seasons
}

export default function EnhancedWeatherParticles({ weatherCode, isDay, holiday, lat }: EnhancedWeatherParticlesProps) {

  const isRaining = [51,53,55,56,57,61,63,65,66,67,80,81,82].includes(weatherCode)
  const isLightDrizzle = [51,53,55].includes(weatherCode) // Light drizzle codes
  const isHeavyRain = [61,63,65,80,81,82].includes(weatherCode)
  const isSnowing = [71,73,75,77,85,86].includes(weatherCode)
  const hasThunder = [95,96,99].includes(weatherCode)
  const hasHail = [96,99].includes(weatherCode) // Thunderstorm with hail
  const isPartlyCloudy = weatherCode === 1
  const isOvercast = [2,3].includes(weatherCode)
  const isFoggy = [45,48].includes(weatherCode)
  const isClear = weatherCode === 0

  // Season inference (month-based, hemisphere aware if lat provided)
  const now = new Date()
  const m = now.getMonth() // 0=Jan ... 11=Dec
  const isNorthern = (lat ?? 0) >= 0
  const month = isNorthern ? m : (m + 6) % 12 // flip seasons for south hemisphere
  const inSpring = month >= 2 && month <= 4   // Mar-May
  const inSummer = month >= 5 && month <= 7   // Jun-Aug
  const inAutumn = month >= 8 && month <= 10  // Sep-Nov
  const inWinter = month === 11 || month <= 1 // Dec-Feb

  // Rain drops with different intensities
  const getRainCount = () => {
    if (hasThunder) return 150 // Heavy thunderstorm rain
    if (isHeavyRain) return 100 // Heavy rain
    if (isLightDrizzle) return 30 // Light drizzle
    if (isRaining) return 70 // Moderate rain
    return 0
  }
  
  const rainDrops = Array.from({ length: getRainCount() }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 2,
    duration: 0.4 + Math.random() * 0.3,
    layer: Math.floor(Math.random() * 3) // 0, 1, or 2 for depth
  }))

  // Snowflakes with parallax and drift
  const snowFlakes = Array.from({ length: isSnowing ? 50 : 0 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 3,
    duration: 4 + Math.random() * 3,
    size: 4 + Math.random() * 8,
    layer: Math.floor(Math.random() * 3)
  }))

  // Leaves for autumn
  const leaves = Array.from({ length: inAutumn && !isRaining && !isSnowing ? 20 : 0 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 5,
    duration: 5 + Math.random() * 3,
    rotation: Math.random() * 360,
    type: ['🍂', '🍁'][Math.floor(Math.random() * 2)]
  }))

  // Butterflies for spring/summer
  const butterflies = Array.from({ length: isDay && inSpring && !isRaining && !isSnowing ? 5 : 0 }, (_, i) => ({
    id: i,
    startX: Math.random() * 100,
    startY: Math.random() * 100,
    delay: Math.random() * 3
  }))

  // Stars for night (only visible when not overcast)
  const stars = Array.from({ length: !isDay && !isOvercast && !isFoggy ? 100 : 0 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 70}%`,
    delay: Math.random() * 3,
    size: 1 + Math.random() * 2
  }))

  // Shooting stars
  const shootingStars = Array.from({ length: !isDay && !isOvercast && !isFoggy ? 3 : 0 }, (_, i) => ({
    id: i,
    delay: i * 10 + 5
  }))

  // Hail particles (for thunderstorm with hail)
  const hailStones = Array.from({ length: hasHail ? 40 : 0 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 1.5,
    duration: 0.3 + Math.random() * 0.2,
    size: 3 + Math.random() * 4, // 3-7px hail
    bounce: Math.random() * 20 + 10 // bounce height
  }))

  // Fog particles (for foggy conditions)
  const fogClouds = Array.from({ length: isFoggy ? 8 : 0 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 120 - 10}%`, // -10% to 110% for edge coverage
    top: `${Math.random() * 100}%`,
    delay: Math.random() * 10,
    duration: 20 + Math.random() * 15,
    size: 200 + Math.random() * 300, // Large fog clouds
    opacity: 0.1 + Math.random() * 0.2
  }))

  // Floating clouds (for partly cloudy/overcast)
  const floatingClouds = Array.from({ length: (isPartlyCloudy ? 3 : isOvercast ? 6 : 0) }, (_, i) => ({
    id: i,
    left: `${Math.random() * 120 - 20}%`,
    top: `${Math.random() * 40}%`, // Upper portion of screen
    delay: Math.random() * 20,
    duration: 30 + Math.random() * 20,
    size: 150 + Math.random() * 200,
    opacity: isOvercast ? 0.3 + Math.random() * 0.2 : 0.2 + Math.random() * 0.15
  }))

  // Lightning flashes (for thunderstorms)
  const lightningFlashes = Array.from({ length: hasThunder ? 1 : 0 }, (_, i) => ({
    id: i,
    delay: 3 + Math.random() * 8 // Random lightning every 3-11 seconds
  }))

  // Holiday particles
  const holidayParticles = (() => {
    if (!holiday) return []
    
    const particles = {
      christmas: '❄️🎄⭐',
      halloween: '🎃🦇👻',
      valentine: '❤️💕💖',
      newyear: '🎆✨🎊',
      easter: '🐰🥚🌷',
      thanksgiving: '🦃🍂🌽'
    }
    
    const icons = particles[holiday]?.split('') || []
    return Array.from({ length: 15 }, (_, i) => ({
      id: i,
      icon: icons[i % icons.length],
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 4,
      duration: 6 + Math.random() * 4
    }))
  })()

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Sun Rays (Daytime, Clear) */}
      {isDay && isClear && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[160vmin] h-[160vmin] rounded-full opacity-20"
               style={{
                 background: 'conic-gradient(from 0deg, rgba(255,255,255,0.0), rgba(255,255,255,0.5) 10deg, rgba(255,255,255,0.0) 20deg)'
               }}
          />
        </div>
      )}

      {/* Moon Glow Beams (Night, Clear) */}
      {!isDay && isClear && (
        <div className="absolute inset-0">
          <div className="absolute top-[-20vmin] right-[-20vmin] w-[120vmin] h-[120vmin] rounded-full opacity-15"
               style={{
                 background: 'radial-gradient(circle at center, rgba(255,255,255,0.25), rgba(255,255,255,0) 60%)'
               }}
          />
        </div>
      )}
      {/* Rain Effect with Parallax */}
      {rainDrops.map((drop) => (
        <motion.div
          key={`rain-${drop.id}`}
          initial={{ y: '-10vh', opacity: 0 }}
          animate={{ 
            y: '110vh', 
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: drop.duration / (drop.layer + 1), // Parallax speed
            delay: drop.delay,
            repeat: Infinity,
            ease: 'linear'
          }}
          style={{ left: drop.left }}
          className={`absolute w-0.5 bg-gradient-to-b from-transparent via-blue-300 to-transparent ${
            drop.layer === 0 ? 'h-12' : drop.layer === 1 ? 'h-10' : 'h-8'
          }`}
        />
      ))}

      {/* Snow Effect with Parallax */}
      {snowFlakes.map((flake) => (
        <motion.div
          key={`snow-${flake.id}`}
          initial={{ y: '-10vh', x: 0, rotate: 0 }}
          animate={{
            y: '110vh',
            x: [0, 100, -100, 0].map(v => v / (flake.layer + 1)),
            rotate: [0, 360],
            opacity: [0, 1, 1, 0]
          }}
          transition={{
            duration: flake.duration / (flake.layer + 1),
            delay: flake.delay,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          style={{ 
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`
          }}
          className={`absolute bg-white rounded-full ${
            flake.layer === 0 ? 'opacity-100' : flake.layer === 1 ? 'opacity-70' : 'opacity-40'
          }`}
        />
      ))}

      {/* Autumn Leaves */}
      {leaves.map((leaf) => (
            <motion.div
              key={`leaf-${leaf.id}`}
              initial={{ y: '-10vh', x: 0, rotate: leaf.rotation }}
              animate={{
                y: '110vh',
                x: [0, 80, -80, 0],
                rotate: [leaf.rotation, leaf.rotation + 360]
              }}
              transition={{
                duration: leaf.duration,
                delay: leaf.delay,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              style={{ left: leaf.left }}
              className="absolute text-2xl"
            >
              {leaf.type}
            </motion.div>
          ))}

      {/* Butterflies */}
      {butterflies.map((butterfly) => (
        <motion.div
          key={`butterfly-${butterfly.id}`}
          initial={{ x: `${butterfly.startX}vw`, y: `${butterfly.startY}vh` }}
          animate={{
            x: [`${butterfly.startX}vw`, `${(butterfly.startX + 30) % 100}vw`, `${butterfly.startX}vw`],
            y: [`${butterfly.startY}vh`, `${(butterfly.startY - 20 + 100) % 100}vh`, `${butterfly.startY}vh`],
            rotate: [0, 10, -10, 0]
          }}
          transition={{
            duration: 10,
            delay: butterfly.delay,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className="absolute text-2xl"
        >
          🦋
        </motion.div>
      ))}

      {/* Night Stars with Twinkle */}
      {stars.map((star) => (
        <motion.div
          key={`star-${star.id}`}
          animate={{
            opacity: [0.3, 1, 0.3],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 2 + star.delay,
            delay: star.delay,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          style={{ 
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`
          }}
          className="absolute bg-white rounded-full"
        />
      ))}

      {/* Shooting Stars */}
      {shootingStars.map((star) => (
        <motion.div
          key={`shooting-${star.id}`}
          initial={{ x: '120vw', y: '-10vh', opacity: 0 }}
          animate={{ 
            x: '-20vw', 
            y: '40vh',
            opacity: [0, 1, 1, 0]
          }}
          transition={{
            duration: 1.5,
            delay: star.delay,
            repeat: Infinity,
            repeatDelay: 25,
            ease: 'linear'
          }}
          className="absolute"
        >
          <div className="w-1 h-1 bg-white rounded-full shadow-[0_0_10px_2px_rgba(255,255,255,0.8)]" />
          <div className="w-20 h-0.5 bg-gradient-to-r from-white to-transparent absolute top-0 right-0" />
        </motion.div>
      ))}

      {/* Aurora Borealis (for very cold regions at night) */}
      {!isDay && inWinter && (isClear || isPartlyCloudy) && (
        <motion.div
          animate={{
            opacity: [0.3, 0.6, 0.3],
            scaleY: [1, 1.1, 1]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-green-400/20 via-blue-400/10 to-transparent pointer-events-none"
        />
      )}

      {/* Lightning Flash */}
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

      {/* Fog Effect */}
      {isFoggy && (
        <motion.div
          animate={{
            x: ['-100%', '100%'],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear'
          }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-400/30 to-transparent"
        />
      )}

      {/* Holiday Particles */}
      {holidayParticles.map((particle) => (
        <motion.div
          key={`holiday-${particle.id}`}
          initial={{ y: '110vh', rotate: 0 }}
          animate={{
            y: '-10vh',
            x: [0, 50, -50, 0],
            rotate: [0, 360]
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          style={{ left: particle.left }}
          className="absolute text-3xl"
        >
          {particle.icon}
        </motion.div>
      ))}

      {/* Icicles at top (for snow/winter) */}
      {isSnowing && (
        <div className="absolute top-0 left-0 right-0 flex justify-around">
          {Array.from({ length: 20 }, (_, i) => (
            <motion.div
              key={`icicle-${i}`}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: [0, 1, 1] }}
              transition={{
                duration: 2,
                delay: i * 0.1,
                repeat: Infinity,
                repeatDelay: 10
              }}
              className="w-1 h-8 bg-gradient-to-b from-blue-200 to-transparent origin-top"
            />
          ))}
        </div>
      )}

      {/* Puddles/Ripples (when raining) */}
      {(isRaining || hasThunder) && (
        <div className="absolute inset-x-0 bottom-0 h-40">
          {Array.from({ length: 10 }, (_, i) => (
            <motion.div
              key={`ripple-${i}`}
              initial={{ scale: 0, opacity: 0.6 }}
              animate={{ scale: [0, 1, 1.4], opacity: [0.6, 0.4, 0] }}
              transition={{ duration: 2 + Math.random(), delay: i * 0.3, repeat: Infinity }}
              className="absolute bottom-2 rounded-full border border-blue-300/40"
              style={{
                width: `${40 + Math.random() * 80}px`,
                height: `${10 + Math.random() * 20}px`,
                left: `${Math.random() * 90}%`
              }}
            />
          ))}
        </div>
      )}

      {/* Hail Stones */}
      {hailStones.map((hail) => (
        <motion.div
          key={`hail-${hail.id}`}
          initial={{ y: '-10vh', opacity: 1 }}
          animate={{ 
            y: ['110vh', `${110 - hail.bounce}vh`, '110vh'],
            opacity: [1, 1, 0]
          }}
          transition={{
            duration: hail.duration,
            delay: hail.delay,
            repeat: Infinity,
            ease: 'easeIn'
          }}
          className="absolute bg-white rounded-full shadow-lg"
          style={{
            left: hail.left,
            width: `${hail.size}px`,
            height: `${hail.size}px`
          }}
        />
      ))}

      {/* Fog Clouds */}
      {fogClouds.map((fog) => (
        <motion.div
          key={`fog-${fog.id}`}
          initial={{ x: '-20vw', opacity: 0 }}
          animate={{ 
            x: ['120vw'],
            opacity: [0, fog.opacity, fog.opacity, 0]
          }}
          transition={{
            duration: fog.duration,
            delay: fog.delay,
            repeat: Infinity,
            ease: 'linear'
          }}
          className="absolute bg-gray-300 rounded-full blur-xl"
          style={{
            left: fog.left,
            top: fog.top,
            width: `${fog.size}px`,
            height: `${fog.size * 0.6}px`
          }}
        />
      ))}

      {/* Floating Clouds */}
      {floatingClouds.map((cloud) => (
        <motion.div
          key={`cloud-${cloud.id}`}
          initial={{ x: '-30vw', opacity: 0 }}
          animate={{ 
            x: ['130vw'],
            opacity: [0, cloud.opacity, cloud.opacity, 0],
            scale: [0.8, 1, 0.8]
          }}
          transition={{
            duration: cloud.duration,
            delay: cloud.delay,
            repeat: Infinity,
            ease: 'linear'
          }}
          className="absolute"
          style={{
            left: cloud.left,
            top: cloud.top
          }}
        >
          <div 
            className="bg-white rounded-full opacity-60 blur-sm"
            style={{
              width: `${cloud.size}px`,
              height: `${cloud.size * 0.6}px`
            }}
          />
          <div 
            className="absolute top-2 left-4 bg-white rounded-full opacity-40 blur-sm"
            style={{
              width: `${cloud.size * 0.7}px`,
              height: `${cloud.size * 0.4}px`
            }}
          />
          <div 
            className="absolute top-4 right-6 bg-white rounded-full opacity-50 blur-sm"
            style={{
              width: `${cloud.size * 0.5}px`,
              height: `${cloud.size * 0.3}px`
            }}
          />
        </motion.div>
      ))}

      {/* Lightning Flashes */}
      {lightningFlashes.map((lightning) => (
        <motion.div
          key={`lightning-${lightning.id}`}
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: [0, 0, 1, 0, 1, 0, 0],
            scale: [1, 1, 1.1, 1, 1.05, 1, 1]
          }}
          transition={{
            duration: 0.3,
            delay: lightning.delay,
            repeat: Infinity,
            repeatDelay: 8 + Math.random() * 12
          }}
          className="absolute inset-0 bg-white pointer-events-none"
          style={{ mixBlendMode: 'screen' }}
        />
      ))}

      {/* Partly Cloudy Sun Rays (filtered through clouds) */}
      {isDay && isPartlyCloudy && (
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div 
            className="w-[140vmin] h-[140vmin] rounded-full opacity-10"
            animate={{ 
              opacity: [0.05, 0.15, 0.05],
              rotate: [0, 360]
            }}
            transition={{
              opacity: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
              rotate: { duration: 60, repeat: Infinity, ease: 'linear' }
            }}
            style={{
              background: 'conic-gradient(from 0deg, rgba(255,255,255,0.0), rgba(255,255,255,0.3) 8deg, rgba(255,255,255,0.0) 16deg, rgba(255,255,255,0.0) 24deg, rgba(255,255,255,0.2) 32deg, rgba(255,255,255,0.0) 40deg)'
            }}
          />
        </div>
      )}
    </div>
  )
}
