'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bug, X, ExternalLink } from 'lucide-react'
import type { WeatherResponse } from '@/types/weather'

interface DataDebugPanelProps {
  weather: WeatherResponse
}

export default function DataDebugPanel({ weather }: DataDebugPanelProps) {
  const [isOpen, setIsOpen] = useState(false)

  const currentData = {
    'Temperature': `${weather.current.temperature_2m}°C`,
    'Feels Like': `${weather.current.apparent_temperature}°C`,
    'Humidity': `${weather.current.relative_humidity_2m}%`,
    'Wind Speed': `${weather.current.wind_speed_10m} m/s`,
    'Wind Direction': `${weather.current.wind_direction_10m}°`,
    'Pressure': `${weather.current.pressure_msl} hPa`,
    'Weather Code': weather.current.weather_code,
    'Cloud Cover': `${weather.current.cloud_cover}%`,
    'Is Day': weather.current.is_day === 1 ? 'Yes' : 'No'
  }

  const locationData = {
    'Latitude': weather.latitude.toFixed(4),
    'Longitude': weather.longitude.toFixed(4),
    'Elevation': `${weather.elevation}m`,
    'Timezone': weather.timezone
  }

  const todayForecast = {
    'Max Temp': `${weather.daily.temperature_2m_max[0]}°C`,
    'Min Temp': `${weather.daily.temperature_2m_min[0]}°C`,
    'Sunrise': new Date(weather.daily.sunrise[0]).toLocaleTimeString(),
    'Sunset': new Date(weather.daily.sunset[0]).toLocaleTimeString(),
    'Precipitation': `${weather.daily.precipitation_sum[0]}mm`,
    'UV Index': weather.daily.uv_index_max[0]
  }

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 z-50 p-3 bg-purple-500 hover:bg-purple-600 text-white rounded-full shadow-lg transition-colors"
        title="Debug Data"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Bug className="w-6 h-6" />}
      </motion.button>

      {/* Debug Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 400 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 400 }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed top-0 right-0 h-full w-full md:w-[500px] z-40 bg-black/95 backdrop-blur-md overflow-y-auto"
          >
            <div className="p-6 space-y-6">
              {/* Header */}
              <div>
                <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                  <Bug className="w-6 h-6" />
                  API Data Debug
                </h2>
                <p className="text-white/60 text-sm">
                  Raw data from Open-Meteo API
                </p>
              </div>

              {/* API Source */}
              <div className="glass rounded-xl p-4">
                <h3 className="text-white font-semibold mb-2">Data Source</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-white/60">Provider:</span>
                    <span className="text-white font-mono">Open-Meteo</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Model:</span>
                    <span className="text-white font-mono">ECMWF IFS</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Update:</span>
                    <span className="text-white font-mono">Every 6h</span>
                  </div>
                </div>
                <a
                  href={`https://api.open-meteo.com/v1/forecast?latitude=${weather.latitude}&longitude=${weather.longitude}&current=temperature_2m,weather_code`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm transition-colors"
                >
                  View Raw API Response
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Location Data */}
              <div className="glass rounded-xl p-4">
                <h3 className="text-white font-semibold mb-3">Location</h3>
                <div className="space-y-2 text-sm">
                  {Object.entries(locationData).map(([key, value]) => (
                    <div key={key} className="flex justify-between">
                      <span className="text-white/60">{key}:</span>
                      <span className="text-white font-mono">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Current Conditions */}
              <div className="glass rounded-xl p-4">
                <h3 className="text-white font-semibold mb-3">Current Conditions</h3>
                <div className="space-y-2 text-sm">
                  {Object.entries(currentData).map(([key, value]) => (
                    <div key={key} className="flex justify-between">
                      <span className="text-white/60">{key}:</span>
                      <span className="text-white font-mono">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Today's Forecast */}
              <div className="glass rounded-xl p-4">
                <h3 className="text-white font-semibold mb-3">Today's Forecast</h3>
                <div className="space-y-2 text-sm">
                  {Object.entries(todayForecast).map(([key, value]) => (
                    <div key={key} className="flex justify-between">
                      <span className="text-white/60">{key}:</span>
                      <span className="text-white font-mono">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Why Forecasts Differ */}
              <div className="glass rounded-xl p-4">
                <h3 className="text-white font-semibold mb-3">⚠️ Why Forecasts Differ</h3>
                <ul className="space-y-2 text-sm text-white/70 list-disc list-inside">
                  <li><strong>Models:</strong> Each service uses different weather models</li>
                  <li><strong>Update Frequency:</strong> Some update every 3h, others every 6h</li>
                  <li><strong>Grid Resolution:</strong> Different spatial resolution (9km vs 25km)</li>
                  <li><strong>Interpretation:</strong> Different algorithms for "feels like" temp</li>
                  <li><strong>Data Sources:</strong> Mix of satellites, stations, radar varies</li>
                </ul>
              </div>

              {/* Compare With */}
              <div className="glass rounded-xl p-4">
                <h3 className="text-white font-semibold mb-3">Compare With</h3>
                <div className="space-y-2">
                  <a
                    href={`https://www.weather.gov/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white text-sm transition-colors"
                  >
                    🇺🇸 NOAA Weather
                  </a>
                  <a
                    href={`https://www.metoffice.gov.uk/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white text-sm transition-colors"
                  >
                    🇬🇧 Met Office
                  </a>
                  <a
                    href={`https://www.windy.com/?${weather.latitude},${weather.longitude},8`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white text-sm transition-colors"
                  >
                    🌍 Windy (ECMWF)
                  </a>
                  <a
                    href={`https://openweathermap.org/city/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white text-sm transition-colors"
                  >
                    ☀️ OpenWeatherMap
                  </a>
                </div>
              </div>

              {/* JSON View */}
              <div className="glass rounded-xl p-4">
                <h3 className="text-white font-semibold mb-3">Full API Response</h3>
                <pre className="text-xs text-white/70 overflow-x-auto bg-black/50 p-3 rounded">
                  {JSON.stringify(weather, null, 2)}
                </pre>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
