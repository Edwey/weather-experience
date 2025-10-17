'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import CinematicWeatherBackground from '@/components/CinematicWeatherBackground'

type Season = 'spring' | 'summer' | 'autumn' | 'winter'

export default function DemoPage() {
  const [weatherCode, setWeatherCode] = useState(0)
  const [isDay, setIsDay] = useState(true)
  const [season, setSeason] = useState<Season>('spring')
  const [temperature, setTemperature] = useState(20)

  const weatherOptions = [
    { code: 0, name: 'Clear Sky' },
    { code: 1, name: 'Mainly Clear' },
    { code: 2, name: 'Partly Cloudy' },
    { code: 3, name: 'Overcast' },
    { code: 45, name: 'Fog' },
    { code: 48, name: 'Depositing Rime Fog' },
    { code: 51, name: 'Light Drizzle' },
    { code: 53, name: 'Moderate Drizzle' },
    { code: 55, name: 'Dense Drizzle' },
    { code: 61, name: 'Slight Rain' },
    { code: 63, name: 'Moderate Rain' },
    { code: 65, name: 'Heavy Rain' },
    { code: 71, name: 'Slight Snow' },
    { code: 73, name: 'Moderate Snow' },
    { code: 75, name: 'Heavy Snow' },
    { code: 80, name: 'Slight Rain Showers' },
    { code: 81, name: 'Moderate Rain Showers' },
    { code: 82, name: 'Violent Rain Showers' },
    { code: 85, name: 'Slight Snow Showers' },
    { code: 86, name: 'Heavy Snow Showers' },
    { code: 95, name: 'Thunderstorm' },
    { code: 96, name: 'Thunderstorm with Hail' },
    { code: 99, name: 'Thunderstorm with Heavy Hail' }
  ]

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Cinematic Background */}
      <CinematicWeatherBackground
        weatherCode={weatherCode}
        isDay={isDay}
        season={season}
        temperature={temperature}
      />

      {/* Demo Controls */}
      <div className="relative z-10 container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <h1 className="text-5xl font-black text-white mb-2 drop-shadow-2xl">
            🎬 Cinematic Weather Background Demo
          </h1>
          <p className="text-white/80 text-lg drop-shadow-lg">
            Test all weather conditions, seasons, and time of day
          </p>
        </motion.div>

        {/* Control Panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-dark rounded-3xl p-8 max-w-4xl mx-auto"
        >
          {/* Weather Selection */}
          <div className="mb-6">
            <label className="block text-white font-bold mb-3 text-lg">
              Weather Condition
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
              {weatherOptions.map(option => (
                <button
                  key={option.code}
                  onClick={() => setWeatherCode(option.code)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    weatherCode === option.code
                      ? 'bg-blue-500 text-white shadow-lg scale-105'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {option.name}
                </button>
              ))}
            </div>
          </div>

          {/* Season Selection */}
          <div className="mb-6">
            <label className="block text-white font-bold mb-3 text-lg">
              Season
            </label>
            <div className="grid grid-cols-4 gap-3">
              {(['spring', 'summer', 'autumn', 'winter'] as Season[]).map(s => (
                <button
                  key={s}
                  onClick={() => setSeason(s)}
                  className={`px-6 py-3 rounded-xl font-semibold capitalize transition-all ${
                    season === s
                      ? 'bg-green-500 text-white shadow-lg scale-105'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {s === 'spring' && '🌸'}
                  {s === 'summer' && '☀️'}
                  {s === 'autumn' && '🍂'}
                  {s === 'winter' && '❄️'}
                  {' '}
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Day/Night Toggle */}
          <div className="mb-6">
            <label className="block text-white font-bold mb-3 text-lg">
              Time of Day
            </label>
            <div className="flex gap-3">
              <button
                onClick={() => setIsDay(true)}
                className={`flex-1 px-6 py-3 rounded-xl font-semibold transition-all ${
                  isDay
                    ? 'bg-yellow-500 text-white shadow-lg scale-105'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                ☀️ Day
              </button>
              <button
                onClick={() => setIsDay(false)}
                className={`flex-1 px-6 py-3 rounded-xl font-semibold transition-all ${
                  !isDay
                    ? 'bg-indigo-600 text-white shadow-lg scale-105'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                🌙 Night
              </button>
            </div>
          </div>

          {/* Temperature Slider */}
          <div className="mb-6">
            <label className="block text-white font-bold mb-3 text-lg">
              Temperature: {temperature}°C
            </label>
            <input
              type="range"
              min="-30"
              max="50"
              value={temperature}
              onChange={(e) => setTemperature(Number(e.target.value))}
              className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
              style={{
                background: `linear-gradient(to right, 
                  #3b82f6 0%, 
                  #10b981 ${((temperature + 30) / 80) * 50}%, 
                  #ef4444 100%)`
              }}
            />
            <div className="flex justify-between text-white/60 text-sm mt-2">
              <span>-30°C (Freezing)</span>
              <span>10°C (Cool)</span>
              <span>30°C (Hot)</span>
              <span>50°C (Extreme)</span>
            </div>
          </div>

          {/* Current Settings Display */}
          <div className="mt-8 p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="text-white/70 text-sm mb-2 font-semibold">Current Settings:</div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-white">
              <div>
                <div className="text-xs text-white/50">Weather</div>
                <div className="font-bold">
                  {weatherOptions.find(w => w.code === weatherCode)?.name}
                </div>
              </div>
              <div>
                <div className="text-xs text-white/50">Season</div>
                <div className="font-bold capitalize">{season}</div>
              </div>
              <div>
                <div className="text-xs text-white/50">Time</div>
                <div className="font-bold">{isDay ? 'Day' : 'Night'}</div>
              </div>
              <div>
                <div className="text-xs text-white/50">Temp</div>
                <div className="font-bold">{temperature}°C</div>
              </div>
            </div>
          </div>

          {/* Quick Presets */}
          <div className="mt-6">
            <label className="block text-white font-bold mb-3 text-lg">
              Quick Presets
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              <button
                onClick={() => {
                  setWeatherCode(0)
                  setIsDay(true)
                  setSeason('summer')
                  setTemperature(35)
                }}
                className="px-4 py-2 rounded-lg bg-orange-500/20 text-white hover:bg-orange-500/30 text-sm"
              >
                ☀️ Hot Summer Day
              </button>
              <button
                onClick={() => {
                  setWeatherCode(75)
                  setIsDay(false)
                  setSeason('winter')
                  setTemperature(-15)
                }}
                className="px-4 py-2 rounded-lg bg-blue-500/20 text-white hover:bg-blue-500/30 text-sm"
              >
                ❄️ Snowy Winter Night
              </button>
              <button
                onClick={() => {
                  setWeatherCode(95)
                  setIsDay(false)
                  setSeason('autumn')
                  setTemperature(18)
                }}
                className="px-4 py-2 rounded-lg bg-purple-500/20 text-white hover:bg-purple-500/30 text-sm"
              >
                ⛈️ Autumn Thunderstorm
              </button>
              <button
                onClick={() => {
                  setWeatherCode(0)
                  setIsDay(true)
                  setSeason('spring')
                  setTemperature(22)
                }}
                className="px-4 py-2 rounded-lg bg-pink-500/20 text-white hover:bg-pink-500/30 text-sm"
              >
                🌸 Spring Blossoms
              </button>
            </div>
          </div>
        </motion.div>

        {/* Sample UI Overlay - Shows the background works with UI on top */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 glass rounded-3xl p-8 max-w-2xl mx-auto"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Sample Weather UI</h2>
          <div className="grid grid-cols-2 gap-6">
            <div className="text-center">
              <div className="text-6xl font-black text-white mb-2">{temperature}°</div>
              <div className="text-white/70">
                {weatherOptions.find(w => w.code === weatherCode)?.name}
              </div>
            </div>
            <div className="flex flex-col justify-center gap-2">
              <div className="flex justify-between text-white">
                <span className="text-white/70">Season:</span>
                <span className="font-semibold capitalize">{season}</span>
              </div>
              <div className="flex justify-between text-white">
                <span className="text-white/70">Time:</span>
                <span className="font-semibold">{isDay ? 'Daytime' : 'Nighttime'}</span>
              </div>
              <div className="flex justify-between text-white">
                <span className="text-white/70">Code:</span>
                <span className="font-semibold">{weatherCode}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Back to Home */}
        <div className="mt-8 text-center">
          <a
            href="/"
            className="inline-block px-6 py-3 bg-white/20 hover:bg-white/30 text-white font-semibold rounded-xl transition-all"
          >
            ← Back to Weather App
          </a>
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: white;
          cursor: pointer;
          box-shadow: 0 0 10px rgba(0,0,0,0.3);
        }
        .slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: white;
          cursor: pointer;
          border: none;
          box-shadow: 0 0 10px rgba(0,0,0,0.3);
        }
      `}</style>
    </div>
  )
}
