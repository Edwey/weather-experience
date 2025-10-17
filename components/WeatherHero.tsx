'use client'

import { motion } from 'framer-motion'
import { Droplet, Wind, Eye, Gauge, Sun, Cloud, Droplets } from 'lucide-react'
import { getWeatherData } from '@/utils/weatherCodes'
import { convertTemp, convertWindSpeed, getTempSymbol, getWindSpeedUnit } from '@/utils/units'
import AnimatedCounter from '@/components/AnimatedCounter'
import TickingClock from '@/components/TickingClock'
import type { WeatherResponse } from '@/types/weather'
import type { TempUnit } from '@/utils/units'

interface WeatherHeroProps {
  weather: WeatherResponse
  location: string
  unit: TempUnit
}

export default function WeatherHero({ weather, location, unit }: WeatherHeroProps) {
  const current = weather.current
  const weatherData = getWeatherData(current.weather_code)
  
  const temp = convertTemp(current.temperature_2m, unit)
  const feelsLike = convertTemp(current.apparent_temperature, unit)
  const windSpeed = convertWindSpeed(current.wind_speed_10m, unit)
  
  // Calculate time of day progress for sun timeline
  const now = new Date()
  const sunrise = new Date(weather.daily.sunrise[0])
  const sunset = new Date(weather.daily.sunset[0])
  const totalDay = sunset.getTime() - sunrise.getTime()
  const elapsed = now.getTime() - sunrise.getTime()
  const progress = Math.max(0, Math.min(100, (elapsed / totalDay) * 100))

  const formatTime = (dateStr: string) => {
    return new Date(dateStr).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', timeZone: weather.timezone })
  }

  const weatherIconVariants = {
    initial: { rotate: 0, scale: 1 },
    animate: {
      rotate: [0, 5, -5, 0],
      scale: [1, 1.1, 1],
      transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' }
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-dark rounded-3xl p-8 mb-8 overflow-hidden relative"
    >
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      
      <div className="relative z-10 grid md:grid-cols-3 gap-8">
        {/* LEFT: Location & Main Info */}
        <div>
          <div className="mb-6">
            <div className="text-white/70 mb-1">{location}</div>
            <div className="text-xs text-white/50">
              {weather.latitude.toFixed(2)}°, {weather.longitude.toFixed(2)}°
            </div>
            <div className="mt-2">
              <TickingClock timezone={weather.timezone} className="text-white/80" />
            </div>
          </div>

          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 100 }}
            className="text-8xl font-black text-white mb-2"
          >
            <AnimatedCounter value={temp} decimals={0} />°{getTempSymbol(unit)}
          </motion.div>

          <div className="text-white/80 mb-4">
            Feels like <strong className="text-white">{feelsLike}°{getTempSymbol(unit)}</strong>
          </div>

          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl">{weatherData.icon}</span>
            <div>
              <div className="text-white font-semibold">{weatherData.main}</div>
              <div className="text-sm text-white/70">{weatherData.description}</div>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-sm">
            {current.is_day === 1 ? '☀️ Day' : '🌙 Night'}
          </div>
        </div>

        {/* CENTER: Animated Icon */}
        <div className="flex items-center justify-center">
          <motion.div
            variants={weatherIconVariants}
            initial="initial"
            animate="animate"
            className="text-9xl filter drop-shadow-2xl"
          >
            {weatherData.icon}
          </motion.div>
        </div>

        {/* RIGHT: Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <StatCard icon={<Droplet className="w-5 h-5" />} label="Humidity" value={`${current.relative_humidity_2m}%`} />
          <StatCard icon={<Wind className="w-5 h-5" />} label="Wind" value={`${windSpeed} ${getWindSpeedUnit(unit)}`} />
          <StatCard icon={<Gauge className="w-5 h-5" />} label="Pressure" value={`${current.pressure_msl} hPa`} />
          <StatCard icon={<Eye className="w-5 h-5" />} label="Visibility" value="10 km" />
          <StatCard icon={<Cloud className="w-5 h-5" />} label="Cloud Cover" value={`${current.cloud_cover}%`} />
          <StatCard icon={<Droplets className="w-5 h-5" />} label="Precip" value={`${current.precipitation.toFixed(1)} mm`} />
        </div>
      </div>

      {/* Sun Timeline */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-8 pt-6 border-t border-white/20"
      >
        <div className="flex items-center justify-between mb-4 text-white text-sm">
          <div className="flex items-center gap-2">
            <span className="text-lg">🌅</span>
            <div>
              <div className="font-semibold">Sunrise</div>
              <div className="text-white/70">{formatTime(weather.daily.sunrise[0])}</div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-lg">🌇</span>
            <div className="text-right">
              <div className="font-semibold">Sunset</div>
              <div className="text-white/70">{formatTime(weather.daily.sunset[0])}</div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="relative h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="h-full bg-gradient-to-r from-orange-400 to-yellow-300 rounded-full"
          />
          <motion.div
            initial={{ x: '-50%' }}
            animate={{ left: `${progress}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg border-2 border-yellow-400"
          />
        </div>

        <div className="flex justify-center gap-6 mt-3 text-xs text-white/60">
          <span>Daylight: {(weather.daily.daylight_duration[0] / 3600).toFixed(1)}h</span>
          <span>Sunshine: {((weather.daily.sunshine_duration?.[0] || 0) / 3600).toFixed(1)}h</span>
        </div>
      </motion.div>
    </motion.div>
  )
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="glass-light rounded-xl p-3"
    >
      <div className="flex items-center gap-2 mb-1 text-white/70">
        {icon}
        <span className="text-xs">{label}</span>
      </div>
      <div className="text-white font-bold text-lg">{value}</div>
    </motion.div>
  )
}
