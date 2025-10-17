'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import EnhancedWeatherParticles from './EnhancedWeatherParticles'

export default function WeatherParticleTest() {
  const [weatherCode, setWeatherCode] = useState(0)
  const [isDay, setIsDay] = useState(true)
  const [lat, setLat] = useState(51.5) // London latitude

  // Weather code mappings for easy testing
  const weatherTests = [
    { code: 0, name: 'Clear Sky', emoji: '☀️', particles: 'Sun rays' },
    { code: 1, name: 'Partly Cloudy', emoji: '🌤️', particles: 'Filtered sun rays + floating clouds' },
    { code: 2, name: 'Partly Cloudy', emoji: '⛅', particles: 'Floating clouds' },
    { code: 3, name: 'Overcast', emoji: '☁️', particles: 'Dense floating clouds' },
    { code: 45, name: 'Fog', emoji: '🌫️', particles: 'Fog clouds + blur effect' },
    { code: 51, name: 'Light Drizzle', emoji: '🌦️', particles: '30 light rain drops' },
    { code: 61, name: 'Slight Rain', emoji: '🌧️', particles: '70 rain drops + ripples' },
    { code: 63, name: 'Moderate Rain', emoji: '🌧️', particles: '100 rain drops + ripples' },
    { code: 65, name: 'Heavy Rain', emoji: '⛈️', particles: '100 heavy rain drops' },
    { code: 71, name: 'Slight Snow', emoji: '🌨️', particles: '50 snowflakes + icicles' },
    { code: 73, name: 'Moderate Snow', emoji: '❄️', particles: '50 snowflakes + icicles' },
    { code: 75, name: 'Heavy Snow', emoji: '❄️', particles: '50 snowflakes + icicles' },
    { code: 95, name: 'Thunderstorm', emoji: '⛈️', particles: '150 rain drops + lightning' },
    { code: 96, name: 'Thunderstorm + Hail', emoji: '⛈️', particles: '150 rain + 40 hail + lightning' },
    { code: 99, name: 'Heavy Thunderstorm', emoji: '⛈️', particles: '150 rain + 40 hail + lightning' }
  ]

  // Season info based on current month
  const getCurrentSeason = () => {
    const month = new Date().getMonth()
    if (month >= 2 && month <= 4) return 'Spring 🌸'
    if (month >= 5 && month <= 7) return 'Summer ☀️'
    if (month >= 8 && month <= 10) return 'Autumn 🍂'
    return 'Winter ❄️'
  }

  // Particle logic display
  const getParticleInfo = () => {
    const isRaining = [51,53,55,56,57,61,63,65,66,67,80,81,82].includes(weatherCode)
    const isLightDrizzle = [51,53,55].includes(weatherCode)
    const isHeavyRain = [61,63,65,80,81,82].includes(weatherCode)
    const isSnowing = [71,73,75,77,85,86].includes(weatherCode)
    const hasThunder = [95,96,99].includes(weatherCode)
    const hasHail = [96,99].includes(weatherCode)
    const isPartlyCloudy = weatherCode === 1
    const isOvercast = [2,3].includes(weatherCode)
    const isFoggy = [45,48].includes(weatherCode)
    const isClear = weatherCode === 0
    
    const month = new Date().getMonth()
    const inAutumn = month >= 8 && month <= 10
    const inSpring = month >= 2 && month <= 4
    
    const showLeaves = inAutumn && !isRaining && !isSnowing && !hasThunder
    const showButterflies = isDay && inSpring && !isRaining && !isSnowing && !hasThunder
    const showStars = !isDay && !isOvercast && !isFoggy
    
    const getRainCount = () => {
      if (hasThunder) return 150
      if (isHeavyRain) return 100
      if (isLightDrizzle) return 30
      if (isRaining) return 70
      return 0
    }
    
    return {
      isRaining: isRaining || hasThunder,
      isLightDrizzle,
      isHeavyRain,
      isSnowing,
      hasThunder,
      hasHail,
      isPartlyCloudy,
      isOvercast,
      isFoggy,
      isClear,
      showLeaves,
      showButterflies,
      showStars,
      rainCount: getRainCount(),
      snowCount: isSnowing ? 50 : 0,
      leafCount: showLeaves ? 20 : 0,
      butterflyCount: showButterflies ? 5 : 0,
      starCount: showStars ? 100 : 0,
      hailCount: hasHail ? 40 : 0,
      fogCount: isFoggy ? 8 : 0,
      cloudCount: isPartlyCloudy ? 3 : isOvercast ? 6 : 0,
      lightningCount: hasThunder ? 1 : 0
    }
  }

  const particleInfo = getParticleInfo()

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm">
      {/* Weather Particles Background */}
      <EnhancedWeatherParticles
        weatherCode={weatherCode}
        isDay={isDay}
        lat={lat}
      />
      
      {/* Test Controls */}
      <div className="relative z-10 p-6 max-h-screen overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-6">
            <h1 className="text-4xl font-black text-white mb-2">
              🧪 Weather Particle Test Lab
            </h1>
            <p className="text-white/70">
              Test all weather conditions and particle effects
            </p>
          </div>

          {/* Current Status */}
          <div className="glass rounded-2xl p-6 mb-6">
            <div className="grid md:grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-3xl mb-2">
                  {weatherTests.find(w => w.code === weatherCode)?.emoji || '❓'}
                </div>
                <div className="text-white font-bold">
                  {weatherTests.find(w => w.code === weatherCode)?.name || 'Unknown'}
                </div>
                <div className="text-white/60 text-sm">Code: {weatherCode}</div>
              </div>
              <div>
                <div className="text-3xl mb-2">{isDay ? '☀️' : '🌙'}</div>
                <div className="text-white font-bold">{isDay ? 'Day' : 'Night'}</div>
                <div className="text-white/60 text-sm">Time of Day</div>
              </div>
              <div>
                <div className="text-3xl mb-2">🗓️</div>
                <div className="text-white font-bold">{getCurrentSeason()}</div>
                <div className="text-white/60 text-sm">Current Season</div>
              </div>
            </div>
          </div>

          {/* Weather Controls */}
          <div className="glass rounded-2xl p-6 mb-6">
            <h3 className="text-white font-bold mb-4">Weather Conditions</h3>
            <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
              {weatherTests.map(weather => (
                <button
                  key={weather.code}
                  onClick={() => setWeatherCode(weather.code)}
                  className={`p-3 rounded-lg text-sm transition-all ${
                    weatherCode === weather.code
                      ? 'bg-blue-500 text-white scale-105'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <div className="text-lg mb-1">{weather.emoji}</div>
                  <div className="font-semibold">{weather.name}</div>
                  <div className="text-xs opacity-70">{weather.code}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Time & Location Controls */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="glass rounded-2xl p-6">
              <h3 className="text-white font-bold mb-4">Time of Day</h3>
              <div className="flex gap-3">
                <button
                  onClick={() => setIsDay(true)}
                  className={`flex-1 p-3 rounded-lg transition-all ${
                    isDay ? 'bg-yellow-500 text-white' : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  ☀️ Day
                </button>
                <button
                  onClick={() => setIsDay(false)}
                  className={`flex-1 p-3 rounded-lg transition-all ${
                    !isDay ? 'bg-indigo-600 text-white' : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  🌙 Night
                </button>
              </div>
            </div>

            <div className="glass rounded-2xl p-6">
              <h3 className="text-white font-bold mb-4">Location (Latitude)</h3>
              <input
                type="range"
                min="-90"
                max="90"
                value={lat}
                onChange={(e) => setLat(Number(e.target.value))}
                className="w-full"
              />
              <div className="text-white text-sm mt-2">
                {lat}° ({lat >= 0 ? 'Northern' : 'Southern'} Hemisphere)
              </div>
            </div>
          </div>

          {/* Particle Debug Info */}
          <div className="glass rounded-2xl p-6 mb-6">
            <h3 className="text-white font-bold mb-4">🔍 Particle Debug Info</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-white/80 font-semibold mb-3">Weather States</h4>
                <div className="space-y-2 text-sm">
                  <div className={`flex justify-between ${particleInfo.isClear ? 'text-green-400' : 'text-white/50'}`}>
                    <span>Clear:</span>
                    <span>{particleInfo.isClear ? '✅' : '❌'}</span>
                  </div>
                  <div className={`flex justify-between ${particleInfo.isPartlyCloudy ? 'text-gray-300' : 'text-white/50'}`}>
                    <span>Partly Cloudy:</span>
                    <span>{particleInfo.isPartlyCloudy ? '✅' : '❌'}</span>
                  </div>
                  <div className={`flex justify-between ${particleInfo.isOvercast ? 'text-gray-400' : 'text-white/50'}`}>
                    <span>Overcast:</span>
                    <span>{particleInfo.isOvercast ? '✅' : '❌'}</span>
                  </div>
                  <div className={`flex justify-between ${particleInfo.isFoggy ? 'text-gray-500' : 'text-white/50'}`}>
                    <span>Foggy:</span>
                    <span>{particleInfo.isFoggy ? '✅' : '❌'}</span>
                  </div>
                  <div className={`flex justify-between ${particleInfo.isLightDrizzle ? 'text-blue-300' : 'text-white/50'}`}>
                    <span>Light Drizzle:</span>
                    <span>{particleInfo.isLightDrizzle ? '✅' : '❌'}</span>
                  </div>
                  <div className={`flex justify-between ${particleInfo.isRaining ? 'text-blue-400' : 'text-white/50'}`}>
                    <span>Raining:</span>
                    <span>{particleInfo.isRaining ? '✅' : '❌'}</span>
                  </div>
                  <div className={`flex justify-between ${particleInfo.isSnowing ? 'text-blue-200' : 'text-white/50'}`}>
                    <span>Snowing:</span>
                    <span>{particleInfo.isSnowing ? '✅' : '❌'}</span>
                  </div>
                  <div className={`flex justify-between ${particleInfo.hasThunder ? 'text-yellow-400' : 'text-white/50'}`}>
                    <span>Thunder:</span>
                    <span>{particleInfo.hasThunder ? '✅' : '❌'}</span>
                  </div>
                  <div className={`flex justify-between ${particleInfo.hasHail ? 'text-white' : 'text-white/50'}`}>
                    <span>Hail:</span>
                    <span>{particleInfo.hasHail ? '✅' : '❌'}</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="text-white/80 font-semibold mb-3">Particle Counts</h4>
                <div className="space-y-2 text-sm">
                  <div className={`flex justify-between ${particleInfo.rainCount > 0 ? 'text-blue-400' : 'text-white/50'}`}>
                    <span>💧 Rain Drops:</span>
                    <span>{particleInfo.rainCount}</span>
                  </div>
                  <div className={`flex justify-between ${particleInfo.hailCount > 0 ? 'text-white' : 'text-white/50'}`}>
                    <span>🧊 Hail Stones:</span>
                    <span>{particleInfo.hailCount}</span>
                  </div>
                  <div className={`flex justify-between ${particleInfo.snowCount > 0 ? 'text-blue-200' : 'text-white/50'}`}>
                    <span>❄️ Snowflakes:</span>
                    <span>{particleInfo.snowCount}</span>
                  </div>
                  <div className={`flex justify-between ${particleInfo.cloudCount > 0 ? 'text-gray-300' : 'text-white/50'}`}>
                    <span>☁️ Clouds:</span>
                    <span>{particleInfo.cloudCount}</span>
                  </div>
                  <div className={`flex justify-between ${particleInfo.fogCount > 0 ? 'text-gray-400' : 'text-white/50'}`}>
                    <span>🌫️ Fog Clouds:</span>
                    <span>{particleInfo.fogCount}</span>
                  </div>
                  <div className={`flex justify-between ${particleInfo.lightningCount > 0 ? 'text-yellow-400' : 'text-white/50'}`}>
                    <span>⚡ Lightning:</span>
                    <span>{particleInfo.lightningCount}</span>
                  </div>
                  <div className={`flex justify-between ${particleInfo.leafCount > 0 ? 'text-orange-400' : 'text-white/50'}`}>
                    <span>🍂 Leaves:</span>
                    <span>{particleInfo.leafCount}</span>
                  </div>
                  <div className={`flex justify-between ${particleInfo.butterflyCount > 0 ? 'text-pink-400' : 'text-white/50'}`}>
                    <span>🦋 Butterflies:</span>
                    <span>{particleInfo.butterflyCount}</span>
                  </div>
                  <div className={`flex justify-between ${particleInfo.starCount > 0 ? 'text-yellow-200' : 'text-white/50'}`}>
                    <span>⭐ Stars:</span>
                    <span>{particleInfo.starCount}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Close Button */}
          <div className="text-center">
            <a
              href="/"
              className="inline-block px-8 py-3 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl transition-colors"
            >
              ← Back to Weather App
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
