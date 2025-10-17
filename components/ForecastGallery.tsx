'use client'

import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CloudRain, Wind, Sun as SunIcon, X, Clock, Droplets } from 'lucide-react'
import { getWeatherData, getWeatherPenalty } from '@/utils/weatherCodes'
import { convertTemp, getTempSymbol } from '@/utils/units'
import ForecastExplainer from './ForecastExplainer'
import type { DailyWeather, HourlyWeather } from '@/types/weather'
import type { TempUnit } from '@/utils/units'

interface ForecastGalleryProps {
  daily: DailyWeather
  hourly: HourlyWeather
  timezone: string
  unit: TempUnit
}

export default function ForecastGallery({ daily, hourly, timezone, unit }: ForecastGalleryProps) {
  const [selectedDay, setSelectedDay] = useState<number | null>(null)

  // Get hourly data for a specific day
  const getHourlyForDay = (dayIndex: number) => {
    const dayStart = new Date(daily.time[dayIndex])
    const dayEnd = new Date(dayStart)
    dayEnd.setHours(23, 59, 59)
    
    const dayHourly: Array<{
      time: string
      temp: number
      weatherCode: number
      precipitation: number
      windSpeed: number
      humidity: number
    }> = []
    
    hourly.time.forEach((time, i) => {
      const hourDate = new Date(time)
      if (hourDate >= dayStart && hourDate <= dayEnd) {
        dayHourly.push({
          time,
          temp: hourly.temperature_2m[i],
          weatherCode: hourly.weather_code[i],
          precipitation: hourly.precipitation_probability[i],
          windSpeed: hourly.wind_speed_10m[i],
          humidity: hourly.relative_humidity_2m[i]
        })
      }
    })
    
    return dayHourly
  }

  // Calculate dominant weather code - for today, use from current hour onwards
  const getDominantWeatherCode = (dayIndex: number): number => {
    const now = new Date()
    const dayStart = new Date(daily.time[dayIndex])
    const dayEnd = new Date(dayStart)
    dayEnd.setHours(23, 59, 59)
    
    const isToday = dayIndex === 0
    
    // Get hourly weather codes for this day
    const dayHours: number[] = []
    hourly.time.forEach((time, i) => {
      const hourDate = new Date(time)
      
      if (isToday) {
        // For today, only consider current hour onwards
        if (hourDate >= now && hourDate <= dayEnd) {
          dayHours.push(hourly.weather_code[i])
        }
      } else {
        // For future days, consider daylight hours (6 AM - 9 PM)
        if (hourDate >= dayStart && hourDate <= dayEnd) {
          const hour = hourDate.getHours()
          if (hour >= 6 && hour <= 21) {
            dayHours.push(hourly.weather_code[i])
          }
        }
      }
    })
    
    if (dayHours.length === 0) {
      return daily.weather_code[dayIndex]
    }
    
    // Find most severe weather code
    const maxSeverity = Math.max(...dayHours.map(code => getWeatherPenalty(code)))
    const severeCode = dayHours.find(code => getWeatherPenalty(code) === maxSeverity)
    
    if (severeCode) {
      const sameSeverityCodes = dayHours.filter(code => getWeatherPenalty(code) === maxSeverity)
      const frequency: Record<number, number> = {}
      sameSeverityCodes.forEach(code => {
        frequency[code] = (frequency[code] || 0) + 1
      })
      const mostFrequent = Object.entries(frequency).sort((a, b) => b[1] - a[1])[0]
      return Number(mostFrequent[0])
    }
    
    return daily.weather_code[dayIndex]
  }

  // Calculate Best Day
  const bestDayIndex = useMemo(() => {
    const scores = daily.time.map((_, i) => {
      const avgTemp = (daily.temperature_2m_min[i] + daily.temperature_2m_max[i]) / 2
      
      // Temperature comfort (optimal: 18-24°C)
      const tempScore = Math.abs(avgTemp - 21) * 2
      
      // Precipitation penalty
      const precipScore = (daily.precipitation_probability_max[i] / 10) + (daily.precipitation_sum[i] * 2)
      
      // Weather code penalty
      const weatherScore = getWeatherPenalty(daily.weather_code[i])
      
      // UV index (too high or low is bad)
      const uvScore = Math.abs(daily.uv_index_max[i] - 5) * 0.5
      
      // Wind penalty (>30 km/h is uncomfortable)
      const windScore = Math.max(0, (daily.wind_speed_10m_max[i] - 20) * 0.3)
      
      // Sunshine duration bonus
      const sunshineBonus = -((daily.sunshine_duration?.[i] || 0) / 3600) * 0.5
      
      return tempScore + precipScore + weatherScore + uvScore + windScore + sunshineBonus
    })
    
    return scores.indexOf(Math.min(...scores))
  }, [daily])

  const formatDate = (dateStr: string, isToday: boolean) => {
    if (isToday) return 'Today'
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: timezone })
  }

  const formatTime = (dateStr: string) => {
    return new Date(dateStr).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', timeZone: timezone })
  }

  return (
    <div className="mb-8">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-3xl font-bold text-white text-center mb-2"
      >
        📅 7-Day Forecast Gallery
      </motion.h2>
      <div className="text-center mb-6">
        <p className="text-white/60 text-sm mb-2">
          🖱️ Click any day to see hourly breakdown • Today shows forecast from current hour onwards
        </p>
        <ForecastExplainer />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
        {daily.time.slice(0, 7).map((date, index) => {
          // Use calculated dominant weather code from hourly data
          const dominantCode = getDominantWeatherCode(index)
          const weatherData = getWeatherData(dominantCode)
          const isBest = index === bestDayIndex
          const isToday = index === 0
          const tempMin = convertTemp(daily.temperature_2m_min[index], unit)
          const tempMax = convertTemp(daily.temperature_2m_max[index], unit)
          const tempAvg = Math.round((tempMin + tempMax) / 2)

          return (
            <motion.div
              key={date}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              onClick={() => setSelectedDay(index)}
              className="glass rounded-2xl p-4 relative group cursor-pointer hover:ring-2 hover:ring-white/30 transition-all"
            >
              {/* Badges */}
              {isBest && (
                <motion.div
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  className="absolute -top-2 -right-2 bg-yellow-400 text-black text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 shadow-lg"
                >
                  ⭐ Best
                </motion.div>
              )}
              
              {isToday && (
                <div className="absolute -top-2 -left-2 bg-cyan-400 text-black text-xs font-bold px-2 py-1 rounded-full shadow-lg">
                  📍 Full Day
                </div>
              )}

              {/* Header */}
              <div className="text-center mb-3">
                <div className="text-white font-bold">{formatDate(date, isToday)}</div>
                <div className="text-xs text-white/60">{date}</div>
                {isToday && (
                  <div className="text-xs text-cyan-300 mt-1 font-medium">
                    Entire day forecast
                  </div>
                )}
              </div>

              {/* Weather Icon */}
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="text-5xl text-center mb-3"
              >
                {weatherData.icon}
              </motion.div>

              {/* Temperature */}
              <div className="text-center mb-2">
                <div className="text-3xl font-black text-white">{tempAvg}°{getTempSymbol(unit)}</div>
                <div className="flex justify-between text-sm text-white/70 mt-1">
                  <span>↓ {tempMin}°</span>
                  <span>↑ {tempMax}°</span>
                </div>
              </div>

              {/* Description */}
              <div className="text-center mb-3">
                <div className="text-sm text-white/80 capitalize">
                  {weatherData.description}
                </div>
                <div className="text-xs text-white/40 mt-1 font-mono">
                  Code {dominantCode}
                </div>
              </div>

              <div className="border-t border-white/20 pt-3 space-y-2">
                {/* Precipitation */}
                {daily.precipitation_probability_max[index] > 0 && (
                  <div className="flex items-center justify-between text-xs text-white/70">
                    <div className="flex items-center gap-1">
                      <CloudRain className="w-3 h-3" />
                      <span>Precip</span>
                    </div>
                    <span>{daily.precipitation_probability_max[index]}% ({daily.precipitation_sum[index].toFixed(1)}mm)</span>
                  </div>
                )}

                {/* Wind */}
                <div className="flex items-center justify-between text-xs text-white/70">
                  <div className="flex items-center gap-1">
                    <Wind className="w-3 h-3" />
                    <span>Wind</span>
                  </div>
                  <span>{Math.round(daily.wind_speed_10m_max[index])} km/h</span>
                </div>

                {/* UV Index */}
                <div className="flex items-center justify-between text-xs text-white/70">
                  <div className="flex items-center gap-1">
                    <SunIcon className="w-3 h-3" />
                    <span>UV</span>
                  </div>
                  <span className={getUVClass(daily.uv_index_max[index])}>{daily.uv_index_max[index].toFixed(0)}</span>
                </div>
              </div>

              {/* Sun Times */}
              <div className="flex justify-between text-xs text-white/60 mt-3 pt-3 border-t border-white/20">
                <span>🌅 {formatTime(daily.sunrise[index])}</span>
                <span>🌇 {formatTime(daily.sunset[index])}</span>
              </div>

            </motion.div>
          )
        })}
      </div>

      {/* Hourly Forecast Modal */}
      <AnimatePresence>
        {selectedDay !== null && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDay(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.5 }}
              onDragEnd={(e, { offset, velocity }) => {
                if (offset.y > 100 || velocity.y > 500) {
                  setSelectedDay(null)
                }
              }}
              className="fixed inset-x-0 bottom-0 md:inset-0 md:flex md:items-center md:justify-center z-50 pointer-events-none"
            >
              <div className="pointer-events-auto w-full md:max-w-7xl h-[95vh] md:h-auto md:max-h-[90vh] overflow-hidden">
              <div className="glass rounded-t-3xl md:rounded-3xl p-4 md:p-6 h-full flex flex-col max-h-screen">
                {/* Swipe Indicator (Mobile Only) */}
                <div className="md:hidden flex justify-center mb-2">
                  <div className="w-12 h-1 bg-white/30 rounded-full"></div>
                </div>

                {/* Header */}
                <div className="flex items-start justify-between mb-4 md:mb-6">
                  <div className="flex-1">
                    <h3 className="text-xl md:text-3xl font-bold text-white flex items-center gap-2">
                      📊 {formatDate(daily.time[selectedDay], selectedDay === 0)}
                    </h3>
                    <p className="text-white/60 text-xs md:text-sm mt-1">
                      {getHourlyForDay(selectedDay).length} hours • {timezone}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedDay(null)}
                    className="p-2 md:p-3 hover:bg-white/10 rounded-xl transition-colors group flex-shrink-0"
                  >
                    <X className="w-5 h-5 md:w-6 md:h-6 text-white group-hover:rotate-90 transition-transform" />
                  </button>
                </div>

                {/* Hourly Cards - Scrollable */}
                <div className="flex-1 overflow-y-auto -mx-2 px-2 md:px-2 md:mx-0 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent min-h-0">
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 md:gap-4 pb-2">
                  {getHourlyForDay(selectedDay).map((hour, hourIndex) => {
                    const weatherData = getWeatherData(hour.weatherCode)
                    const temp = convertTemp(hour.temp, unit)
                    const now = new Date()
                    const hourDate = new Date(hour.time)
                    const isCurrentHour = selectedDay === 0 && Math.abs(hourDate.getTime() - now.getTime()) < 1800000

                    return (
                      <motion.div
                        key={hour.time}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: hourIndex * 0.02 }}
                        className={`glass-light rounded-lg md:rounded-xl p-2 md:p-4 hover:scale-105 transition-transform ${
                          isCurrentHour ? 'ring-2 ring-cyan-400 bg-cyan-500/10' : ''
                        }`}
                      >
                        {/* Time */}
                        <div className="text-center mb-1 md:mb-2">
                          <div className="text-white font-bold text-xs md:text-sm flex items-center justify-center gap-1">
                            <Clock className="w-3 h-3" />
                            {hourDate.toLocaleTimeString('en-US', {
                              hour: 'numeric',
                              hour12: true,
                              timeZone: timezone
                            })}
                          </div>
                          {isCurrentHour && (
                            <div className="text-xs text-cyan-300 font-semibold">Now</div>
                          )}
                        </div>

                        {/* Weather Icon */}
                        <div className="text-2xl md:text-3xl text-center mb-1 md:mb-2">
                          {weatherData.icon}
                        </div>

                        {/* Temperature */}
                        <div className="text-center mb-2 md:mb-3">
                          <div className="text-xl md:text-2xl font-black text-white mb-0.5 md:mb-1">
                            {temp}°{getTempSymbol(unit)}
                          </div>
                          <div className="text-xs text-white/70 capitalize leading-tight line-clamp-2">
                            {weatherData.description}
                          </div>
                        </div>

                        {/* Details */}
                        <div className="space-y-1 md:space-y-1.5 text-[10px] md:text-xs bg-white/5 rounded-lg p-1.5 md:p-2">
                          {hour.precipitation > 0 && (
                            <div className="flex items-center justify-between text-white/80">
                              <div className="flex items-center gap-1">
                                <CloudRain className="w-3 h-3 md:w-3.5 md:h-3.5 text-blue-300" />
                                <span className="hidden md:inline">Rain</span>
                                <span className="md:hidden">💧</span>
                              </div>
                              <span className="font-semibold">{hour.precipitation}%</span>
                            </div>
                          )}
                          <div className="flex items-center justify-between text-white/80">
                            <div className="flex items-center gap-1">
                              <Wind className="w-3 h-3 md:w-3.5 md:h-3.5 text-gray-300" />
                              <span className="hidden md:inline">Wind</span>
                              <span className="md:hidden">💨</span>
                            </div>
                            <span className="font-semibold">{Math.round(hour.windSpeed)}</span>
                          </div>
                          <div className="flex items-center justify-between text-white/80">
                            <div className="flex items-center gap-1">
                              <Droplets className="w-3 h-3 md:w-3.5 md:h-3.5 text-blue-400" />
                              <span className="hidden md:inline">Humid</span>
                              <span className="md:hidden">💦</span>
                            </div>
                            <span className="font-semibold">{hour.humidity}%</span>
                          </div>
                        </div>

                        {/* WMO Code Badge */}
                        <div className="text-center mt-1.5 md:mt-2">
                          <span className="inline-block px-1.5 md:px-2 py-0.5 bg-white/10 rounded text-[10px] md:text-xs text-white/50 font-mono">
                            #{hour.weatherCode}
                          </span>
                        </div>
                      </motion.div>
                    )
                  })}
                  </div>
                </div>

                {/* Summary Bar */}
                <div className="grid grid-cols-3 gap-2 md:gap-4 mt-3 md:mt-4 p-3 md:p-4 bg-white/5 rounded-xl text-center">
                  <div>
                    <div className="text-[10px] md:text-xs text-white/60">Min</div>
                    <div className="text-base md:text-lg font-bold text-blue-300">
                      {convertTemp(daily.temperature_2m_min[selectedDay], unit)}°
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] md:text-xs text-white/60">Max</div>
                    <div className="text-base md:text-lg font-bold text-red-300">
                      {convertTemp(daily.temperature_2m_max[selectedDay], unit)}°
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] md:text-xs text-white/60">Rain</div>
                    <div className="text-base md:text-lg font-bold text-white">
                      {daily.precipitation_sum[selectedDay].toFixed(1)}mm
                    </div>
                  </div>
                </div>

                {/* Close Button */}
                <button
                  onClick={() => setSelectedDay(null)}
                  className="w-full mt-3 md:mt-4 py-2.5 md:py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-colors font-semibold text-sm md:text-base"
                >
                  Close
                </button>
              </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

function getUVClass(uv: number): string {
  if (uv < 3) return 'text-green-400'
  if (uv < 6) return 'text-yellow-400'
  if (uv < 8) return 'text-orange-400'
  if (uv < 11) return 'text-red-400'
  return 'text-purple-400'
}
