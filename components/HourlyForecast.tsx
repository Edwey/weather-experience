'use client'

import { motion } from 'framer-motion'
import { getWeatherData } from '@/utils/weatherCodes'
import { convertTemp, getTempSymbol } from '@/utils/units'
import type { HourlyWeather } from '@/types/weather'
import type { TempUnit } from '@/utils/units'

interface HourlyForecastProps {
  hourly: HourlyWeather
  timezone: string
  unit: TempUnit
}

export default function HourlyForecast({ hourly, timezone, unit }: HourlyForecastProps) {
  // Get next 24 hours starting from current hour
  const now = new Date()
  const currentHour = now.getHours()
  
  // Find the index for current hour
  const startIndex = hourly.time.findIndex(time => {
    const hourDate = new Date(time)
    return hourDate >= now
  })

  // Get 24 hours from current time
  const hoursToShow = 24
  const hourlyData = hourly.time.slice(startIndex, startIndex + hoursToShow).map((time, index) => {
    const actualIndex = startIndex + index
    return {
      time,
      temperature: hourly.temperature_2m[actualIndex],
      weatherCode: hourly.weather_code[actualIndex],
      precipitation: hourly.precipitation_probability[actualIndex],
      windSpeed: hourly.wind_speed_10m[actualIndex],
      humidity: hourly.relative_humidity_2m[actualIndex]
    }
  })

  const formatHour = (dateStr: string) => {
    const date = new Date(dateStr)
    const hour = date.getHours()
    const isNow = Math.abs(date.getTime() - now.getTime()) < 1800000 // Within 30 min
    
    if (isNow) return 'Now'
    if (hour === 0) return 'Midnight'
    if (hour === 12) return 'Noon'
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric',
      hour12: true,
      timeZone: timezone 
    })
  }

  return (
    <div className="mb-8">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-3xl font-bold text-white text-center mb-6"
      >
        ⏰ Hourly Forecast (Next 24 Hours)
      </motion.h2>

      {/* Horizontal Scroll Container */}
      <div className="relative">
        <div className="overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
          <div className="flex gap-3 min-w-max px-2">
            {hourlyData.map((hour, index) => {
              const weatherData = getWeatherData(hour.weatherCode)
              const temp = convertTemp(hour.temperature, unit)
              const isNow = formatHour(hour.time) === 'Now'

              return (
                <motion.div
                  key={hour.time}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.02 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className={`glass rounded-2xl p-4 min-w-[140px] relative ${
                    isNow ? 'ring-2 ring-cyan-400' : ''
                  }`}
                >
                  {/* Now Badge */}
                  {isNow && (
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-cyan-400 text-black text-xs font-bold px-3 py-1 rounded-full shadow-lg whitespace-nowrap">
                      ⚡ Now
                    </div>
                  )}

                  {/* Time */}
                  <div className="text-center mb-3">
                    <div className="text-white font-bold text-sm">{formatHour(hour.time)}</div>
                    <div className="text-xs text-white/50">
                      {new Date(hour.time).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric',
                        timeZone: timezone 
                      })}
                    </div>
                  </div>

                  {/* Weather Icon */}
                  <div className="text-4xl text-center mb-2">
                    {weatherData.icon}
                  </div>

                  {/* Temperature */}
                  <div className="text-center mb-3">
                    <div className="text-2xl font-bold text-white">
                      {temp}°{getTempSymbol(unit)}
                    </div>
                    <div className="text-xs text-white/70 capitalize">
                      {weatherData.description}
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-1 text-xs">
                    {/* Precipitation */}
                    {hour.precipitation > 0 && (
                      <div className="flex justify-between text-white/70">
                        <span>💧 Rain</span>
                        <span className="font-semibold">{hour.precipitation}%</span>
                      </div>
                    )}

                    {/* Wind */}
                    <div className="flex justify-between text-white/70">
                      <span>💨 Wind</span>
                      <span className="font-semibold">{Math.round(hour.windSpeed)} m/s</span>
                    </div>

                    {/* Humidity */}
                    <div className="flex justify-between text-white/70">
                      <span>💦 Humid</span>
                      <span className="font-semibold">{hour.humidity}%</span>
                    </div>
                  </div>

                  {/* WMO Code Badge */}
                  <div className="absolute bottom-2 right-2 text-xs text-white/40 font-mono">
                    {hour.weatherCode}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Scroll Hint */}
        <div className="text-center mt-2">
          <p className="text-white/50 text-xs">← Scroll horizontally to see more →</p>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 text-center text-xs text-white/50">
        <p>Updates every hour • WMO codes shown in bottom-right • Timezone: {timezone}</p>
      </div>
    </div>
  )
}
