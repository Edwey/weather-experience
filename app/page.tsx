'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import SearchBar from '@/components/SearchBar'
import WeatherHero from '@/components/WeatherHero'
import ForecastGallery from '@/components/ForecastGallery'
import WeatherCharts from '@/components/WeatherCharts'
import OutfitRecommender from '@/components/OutfitRecommender'
import EnhancedWeatherParticles from '@/components/EnhancedWeatherParticles'
import TimeMachine from '@/components/TimeMachine'
import PWAInstallPrompt from '@/components/PWAInstallPrompt'
import ShareWeather from '@/components/ShareWeather'
import PullToRefresh from '@/components/PullToRefresh'
import WeatherBuddyChat from '@/components/WeatherBuddyChat'
import ParallaxBackground from '@/components/ParallaxBackground'
import LoadingSkeleton from '@/components/LoadingSkeleton'
import { useHolidayTheme } from '@/hooks/useHolidayTheme'
import { useHaptic } from '@/hooks/useHaptic'
import { fetchWeatherData, getCurrentLocation } from '@/utils/api'
import type { WeatherResponse } from '@/types/weather'
import type { TempUnit } from '@/utils/units'
import { getWeatherData } from '@/utils/weatherCodes'
export default function Home() {
  const [weather, setWeather] = useState<WeatherResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [location, setLocation] = useState('London')
  const [unit, setUnit] = useState<TempUnit>('C')
  const [error, setError] = useState<string | null>(null)
  const [currentLat, setCurrentLat] = useState(51.5074)
  const [currentLon, setCurrentLon] = useState(-0.1278)
  
  const { holiday, emoji, theme } = useHolidayTheme()
  const haptic = useHaptic()

  // Load weather for a location
  const loadWeather = async (lat: number, lon: number, locationName?: string) => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchWeatherData(lat, lon)
      if (data) {
        setWeather(data)
        setLocation(locationName || `${lat.toFixed(2)}°, ${lon.toFixed(2)}°`)
        setCurrentLat(lat)
        setCurrentLon(lon)
        haptic.success()
      } else {
        setError('Unable to fetch weather data. Please check your internet connection and try again.')
        haptic.error()
      }
    } catch (error) {
      console.error('Failed to load weather:', error)
      setError('An error occurred while loading weather data. Please try again.')
      haptic.error()
    } finally {
      setLoading(false)
    }
  }

  // Refresh handler for pull-to-refresh
  const handleRefresh = async () => {
    await loadWeather(currentLat, currentLon, location)
  }

  // Initial load - try user location first
  useEffect(() => {
    const init = async () => {
      const userLoc = await getCurrentLocation()
      if (userLoc) {
        await loadWeather(userLoc.lat, userLoc.lon, 'Your Location')
      } else {
        // Default to London
        await loadWeather(51.5074, -0.1278, 'London')
      }
    }
    init()
  }, [])

  // Search handler
  const handleSearch = async (lat: number, lon: number, name: string) => {
    await loadWeather(lat, lon, name)
  }

  // Get background class based on weather
  const getBackgroundClass = () => {
    if (!weather?.current) return 'bg-clear'
    const code = weather.current.weather_code
    const isNight = weather.current.is_day === 0

    if (isNight) return 'bg-night'
    if ([95, 96, 99].includes(code)) return 'bg-storm'
    if ([61, 63, 65, 80, 81, 82].includes(code)) return 'bg-rainy'
    if ([71, 73, 75, 77, 85, 86].includes(code)) return 'bg-snowy'
    if ([2, 3, 45, 48].includes(code)) return 'bg-cloudy'
    return 'bg-clear'
  }

  return (
    <div className={`min-h-screen ${getBackgroundClass()} transition-colors duration-1000 relative overflow-hidden`}>
      {/* Weather Particles */}
      {weather && (
        <EnhancedWeatherParticles 
          weatherCode={weather.current.weather_code} 
          isDay={weather.current.is_day === 1}
          holiday={holiday}
          lat={weather.latitude}
        />
      )}
      
      {/* Main Content */}
      <ParallaxBackground>
        <div className="relative z-10">
          <div className="container mx-auto px-4 py-8">
          {/* Holiday Indicator */}
          {holiday && (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              className="fixed top-4 left-4 z-50"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className={`text-6xl bg-gradient-to-r ${theme} bg-clip-text text-transparent filter drop-shadow-lg`}
              >
                {emoji}
              </motion.div>
            </motion.div>
          )}

          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="text-5xl md:text-6xl font-black text-white mb-2">
              🌈 Weather Experience
            </h1>
            <p className="text-white/70 text-lg">
              Beautiful weather insights powered by Open-Meteo
            </p>
          </div>

          {/* Unit Toggle */}
          <div className="flex justify-center gap-2 mb-6">
            {(['C', 'F', 'K'] as TempUnit[]).map((u) => (
              <button
                key={u}
                onClick={() => {
                  setUnit(u)
                  haptic.toggle()
                }}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  unit === u
                    ? 'bg-white text-blue-600 shadow-lg'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                °{u}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <SearchBar onSearch={handleSearch} loading={loading} />

          {/* Loading State */}
          {loading && (
            <div className="space-y-8">
              {/* Hero Skeleton */}
              <LoadingSkeleton variant="card" className="h-48" />

              {/* Forecast Gallery Skeleton */}
              <div className="space-y-4">
                <div className="h-8 bg-white/20 rounded w-1/3 mx-auto"></div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
                  {Array.from({ length: 7 }).map((_, i) => (
                    <LoadingSkeleton key={i} variant="card" className="h-64" />
                  ))}
                </div>
              </div>

              {/* Charts Skeleton */}
              <LoadingSkeleton variant="chart" className="h-80" />

              {/* Outfit Recommender Skeleton */}
              <LoadingSkeleton variant="card" className="h-32" />

              {/* Time Machine Skeleton */}
            </div>
          )}

          {/* Error State */}
          {!loading && error && (
            <div className="max-w-2xl mx-auto mt-8">
              <div className="glass rounded-3xl p-8 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="text-6xl mb-4"
                >
                  🌤️
                </motion.div>
                <h2 className="text-2xl font-bold text-white mb-4">Weather Data Unavailable</h2>
                <p className="text-white/80 mb-6">{error}</p>

                <div className="space-y-4 text-left bg-white/10 rounded-xl p-6 mb-6">
                  <p className="text-white/70 text-sm">
                    <strong>💡 Troubleshooting tips:</strong>
                  </p>
                  <ul className="text-white/70 text-sm space-y-2 list-disc list-inside">
                    <li>Check your internet connection</li>
                    <li>Disable any ad blockers or VPNs temporarily</li>
                    <li>Try refreshing the page</li>
                    <li>Check if Open-Meteo API is accessible in your region</li>
                    <li>Try searching for a different location</li>
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    onClick={() => window.location.reload()}
                    className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-xl transition-all transform hover:scale-105"
                  >
                    🔄 Retry Connection
                  </button>
                  <button
                    onClick={() => handleSearch(51.5074, -0.1278, 'London')}
                    className="px-6 py-3 bg-white/20 hover:bg-white/30 text-white rounded-xl transition-colors"
                  >
                    🌍 Try London
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Weather Content */}
          {!loading && !error && weather && (
            <div data-weather-card>
              {/* Hero Section */}
              <WeatherHero weather={weather} location={location} unit={unit} />

              {/* 7-Day Forecast Gallery - Click any day to see hourly */}
              <ForecastGallery daily={weather.daily} hourly={weather.hourly} timezone={weather.timezone} unit={unit} />

              {/* Charts */}
              <WeatherCharts hourly={weather.hourly} timezone={weather.timezone} unit={unit} />

              {/* Outfit Recommender */}
              <OutfitRecommender
                temp={weather.current.temperature_2m}
                weatherCode={weather.current.weather_code}
                unit={unit}
              />

              {/* Time Machine */}
              <TimeMachine
                location={location}
                currentTemp={weather.current.temperature_2m}
                lat={weather.latitude}
                lon={weather.longitude}
              />

              {/* Footer */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mt-16 text-center text-white/50 text-sm pb-8"
              >
                <p>Data provided by Open-Meteo • No API key required</p>
                <p className="mt-2">Built with Next.js, TypeScript, Tailwind CSS, Chart.js & Framer Motion</p>
              </motion.div>
            </div>
          )}
        </div>
        </div>
      </ParallaxBackground>

      {/* Pull to Refresh */}
      <PullToRefresh onRefresh={handleRefresh} />

      {/* PWA Install Prompt */}
      <PWAInstallPrompt />

      {/* Share Weather Button */}
      {weather && (
        <ShareWeather
          location={location}
          temp={weather.current.temperature_2m}
          description={getWeatherData(weather.current.weather_code).description}
          icon={getWeatherData(weather.current.weather_code).icon}
          unit={unit}
        />
      )}

      {/* Weather Buddy AI Chat */}
      {weather && (
        <WeatherBuddyChat
          weather={{
            description: getWeatherData(weather.current.weather_code).description,
            temp: weather.current.temperature_2m,
            unit: unit,
            humidity: weather.current.relative_humidity_2m,
            windSpeed: weather.current.wind_speed_10m,
            weatherCode: weather.current.weather_code
          }}
          location={location}
        />
      )}
    </div>
  )
}
