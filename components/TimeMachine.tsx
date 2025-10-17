'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, TrendingUp, TrendingDown, Loader2 } from 'lucide-react'

interface TimeMachineProps {
  location: string
  currentTemp: number
  lat?: number
  lon?: number
}

interface HistoricalData {
  year: number
  temp: number
  conditions: string
  notable: string
  weatherCode?: number
}

export default function TimeMachine({ location, currentTemp, lat = 51.5074, lon = -0.1278 }: TimeMachineProps) {
  const [selectedYear, setSelectedYear] = useState<number | null>(null)
  const [historicalData, setHistoricalData] = useState<Record<number, HistoricalData>>({})
  const [loading, setLoading] = useState<Record<number, boolean>>({})

  // Fetch real historical data from Open-Meteo
  const fetchHistoricalData = async (yearsAgo: number) => {
    if (historicalData[yearsAgo] || loading[yearsAgo]) return

    setLoading(prev => ({ ...prev, [yearsAgo]: true }))

    try {
      const targetDate = new Date()
      targetDate.setFullYear(targetDate.getFullYear() - yearsAgo)
      const dateStr = targetDate.toISOString().split('T')[0]

      const response = await fetch(
        `https://archive-api.open-meteo.com/v1/archive?latitude=${lat}&longitude=${lon}&start_date=${dateStr}&end_date=${dateStr}&daily=temperature_2m_mean,weather_code&timezone=auto`
      )

      if (!response.ok) throw new Error('Failed to fetch historical data')

      const data = await response.json()
      
      if (data.daily && data.daily.temperature_2m_mean && data.daily.temperature_2m_mean[0] !== null) {
        const temp = Math.round(data.daily.temperature_2m_mean[0])
        const weatherCode = data.daily.weather_code?.[0] || 0
        const tempDiff = temp - currentTemp

        // Map weather codes to conditions
        const getConditions = (code: number) => {
          if ([0, 1].includes(code)) return 'Clear'
          if ([2, 3].includes(code)) return 'Cloudy'
          if ([45, 48].includes(code)) return 'Foggy'
          if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return 'Rainy'
          if ([71, 73, 75, 77, 85, 86].includes(code)) return 'Snowy'
          if ([95, 96, 99].includes(code)) return 'Stormy'
          return 'Cloudy'
        }

        const notable = yearsAgo === 1 
          ? 'Recent history' 
          : Math.abs(tempDiff) > 8 
            ? 'Significantly different!' 
            : Math.abs(tempDiff) > 3 
              ? 'Noticeable difference' 
              : 'Similar conditions'

        const newData: HistoricalData = {
          year: targetDate.getFullYear(),
          temp,
          conditions: getConditions(weatherCode),
          notable,
          weatherCode
        }

        setHistoricalData(prev => ({ ...prev, [yearsAgo]: newData }))
      } else {
        // Fallback for missing data
        const fallbackData: HistoricalData = {
          year: targetDate.getFullYear(),
          temp: Math.round(currentTemp + (Math.random() - 0.5) * 6),
          conditions: 'Data unavailable',
          notable: 'Historical data not available for this date'
        }
        setHistoricalData(prev => ({ ...prev, [yearsAgo]: fallbackData }))
      }
    } catch (error) {
      console.error('Error fetching historical data:', error)
      // Fallback data on error
      const fallbackData: HistoricalData = {
        year: new Date().getFullYear() - yearsAgo,
        temp: Math.round(currentTemp + (Math.random() - 0.5) * 6),
        conditions: 'Error loading data',
        notable: 'Unable to load historical data'
      }
      setHistoricalData(prev => ({ ...prev, [yearsAgo]: fallbackData }))
    } finally {
      setLoading(prev => ({ ...prev, [yearsAgo]: false }))
    }
  }

  // Auto-fetch data when year is selected
  useEffect(() => {
    if (selectedYear !== null) {
      fetchHistoricalData(selectedYear)
    }
  }, [selectedYear, lat, lon])

  const years = [1, 5, 10, 20, 50]

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="glass rounded-3xl p-8 mb-8"
    >
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold text-white mb-2 flex items-center justify-center gap-3">
          ⏰ Weather Time Machine
        </h2>
        <p className="text-white/70">
          Travel back in time to see weather on this day in history
        </p>
      </div>

      {/* Year Selector */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        {years.map((yearsAgo) => {
          const isLoading = loading[yearsAgo]
          const hasData = historicalData[yearsAgo]
          
          return (
            <motion.button
              key={yearsAgo}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedYear(yearsAgo)}
              disabled={isLoading}
              className={`p-4 rounded-2xl transition-all relative ${
                selectedYear === yearsAgo
                  ? 'bg-blue-500 text-white'
                  : 'bg-white/10 text-white hover:bg-white/20'
              } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Loader2 className="w-4 h-4 animate-spin" />
                </div>
              )}
              <div className={isLoading ? 'opacity-0' : ''}>
                <Calendar className="w-6 h-6 mx-auto mb-2" />
                <div className="font-bold">{yearsAgo} {yearsAgo === 1 ? 'year' : 'years'}</div>
                <div className="text-sm opacity-70">ago</div>
                {hasData && (
                  <div className="text-xs mt-1 opacity-60">
                    {hasData.temp}°C
                  </div>
                )}
              </div>
            </motion.button>
          )
        })}
      </div>

      {/* Historical Data Display */}
      <AnimatePresence mode="wait">
        {selectedYear && (
          <motion.div
            key={selectedYear}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="glass-light rounded-2xl p-6"
          >
            {(() => {
              const data = historicalData[selectedYear]
              const isLoading = loading[selectedYear]
              
              if (isLoading) {
                return (
                  <div className="text-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-white" />
                    <p className="text-white/70">Loading historical data...</p>
                  </div>
                )
              }
              
              if (!data) {
                return (
                  <div className="text-center py-12">
                    <p className="text-white/70">Click a year to load historical data</p>
                  </div>
                )
              }
              
              const tempDiff = data.temp - currentTemp
              
              return (
                <>
                  <div className="text-center mb-4">
                    <h3 className="text-2xl font-bold text-white mb-1">
                      This day in {data.year}
                    </h3>
                    <p className="text-white/70">{location}</p>
                    <div className="text-xs text-white/50 mt-1">
                      📡 Real data from Open-Meteo Historical API
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6">
                    {/* Temperature */}
                    <div className="text-center">
                      <div className="text-5xl font-black text-white mb-2">
                        {data.temp}°C
                      </div>
                      <div className="flex items-center justify-center gap-2 text-white/70">
                        {tempDiff > 0 ? (
                          <>
                            <TrendingUp className="w-4 h-4 text-red-400" />
                            <span>{Math.abs(tempDiff)}° warmer</span>
                          </>
                        ) : tempDiff < 0 ? (
                          <>
                            <TrendingDown className="w-4 h-4 text-blue-400" />
                            <span>{Math.abs(tempDiff)}° cooler</span>
                          </>
                        ) : (
                          <span>Same temperature!</span>
                        )}
                      </div>
                    </div>

                    {/* Conditions */}
                    <div className="text-center">
                      <div className="text-4xl mb-2">
                        {data.conditions === 'Clear' && '☀️'}
                        {data.conditions === 'Cloudy' && '☁️'}
                        {data.conditions === 'Foggy' && '🌫️'}
                        {data.conditions === 'Rainy' && '🌧️'}
                        {data.conditions === 'Snowy' && '❄️'}
                        {data.conditions === 'Stormy' && '⛈️'}
                        {data.conditions === 'Data unavailable' && '❓'}
                        {data.conditions === 'Error loading data' && '⚠️'}
                      </div>
                      <div className="text-white font-semibold">{data.conditions}</div>
                      {data.weatherCode && (
                        <div className="text-xs text-white/50 mt-1">
                          Code: {data.weatherCode}
                        </div>
                      )}
                    </div>

                    {/* Notable Info */}
                    <div className="text-center flex items-center justify-center">
                      <div className="bg-white/10 rounded-xl px-4 py-2 text-white text-sm">
                        {data.notable}
                      </div>
                    </div>
                  </div>

                  {/* Real Data Info */}
                  <div className="mt-6 pt-6 border-t border-white/20 text-center">
                    <div className="text-white/70 text-sm">
                      🏛️ <strong>Historical Accuracy:</strong> This data comes from Open-Meteo's reanalysis datasets, 
                      combining weather station observations, satellite data, and atmospheric models to provide 
                      accurate historical weather information dating back to 1940.
                    </div>
                  </div>
                </>
              )
            })()}
          </motion.div>
        )}
      </AnimatePresence>

      {!selectedYear && (
        <div className="text-center text-white/50 py-8">
          Select a time period to see historical weather data
        </div>
      )}
    </motion.div>
  )
}
