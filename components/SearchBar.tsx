'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, MapPin, Star, Clock, X, Shuffle } from 'lucide-react'
import { searchLocations, getCurrentLocation } from '@/utils/api'
import { getRandomCity } from '@/utils/randomCities'
import { getFlagEmoji } from '@/utils/countryFlags'
import type { LocationResult } from '@/types/weather'

interface SearchBarProps {
  onSearch: (lat: number, lon: number, name: string) => void
  loading: boolean
}

export default function SearchBar({ onSearch, loading }: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<LocationResult[]>([])
  const [showDropdown, setShowDropdown] = useState(false)
  const [recent, setRecent] = useState<string[]>([])
  const [favorites, setFavorites] = useState<string[]>([])
  const debounceRef = useRef<NodeJS.Timeout>()

  // Load saved data
  useEffect(() => {
    const savedRecent = localStorage.getItem('weather-search-history')
    const savedFavorites = localStorage.getItem('weather-favorites')
    if (savedRecent) setRecent(JSON.parse(savedRecent))
    if (savedFavorites) setFavorites(JSON.parse(savedFavorites))
  }, [])

  // Search locations
  useEffect(() => {
    if (query.length < 2) {
      setResults([])
      return
    }

    if (debounceRef.current) clearTimeout(debounceRef.current)

    debounceRef.current = setTimeout(async () => {
      const locations = await searchLocations(query)
      setResults(locations)
      setShowDropdown(true)
    }, 300)

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [query])

  const handleSelect = (result: LocationResult) => {
    onSearch(result.latitude, result.longitude, result.name)
    setQuery('')
    setShowDropdown(false)
    
    // Add to recent
    const newRecent = [result.name, ...recent.filter(r => r !== result.name)].slice(0, 5)
    setRecent(newRecent)
    localStorage.setItem('weather-search-history', JSON.stringify(newRecent))
  }

  const toggleFavorite = (name: string) => {
    const newFavorites = favorites.includes(name)
      ? favorites.filter(f => f !== name)
      : [...favorites, name].slice(0, 10)
    setFavorites(newFavorites)
    localStorage.setItem('weather-favorites', JSON.stringify(newFavorites))
  }

  const handleGPS = async () => {
    const loc = await getCurrentLocation()
    if (loc) {
      onSearch(loc.lat, loc.lon, 'Your Location')
      setQuery('')
      setShowDropdown(false)
    }
  }

  const handleRandomCity = () => {
    const city = getRandomCity()
    onSearch(city.lat, city.lon, `${city.name}, ${city.country}`)
    setQuery('')
    setShowDropdown(false)
  }

  const handleRecentClick = async (rec: string) => {
    // Search for the location
    const locations = await searchLocations(rec)
    if (locations.length > 0) {
      handleSelect(locations[0]) // Use the first result
    } else {
      // If no results found, just set the query for manual search
      setQuery(rec)
    }
  }

  return (
    <div className="relative max-w-2xl mx-auto mb-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative"
      >
        {/* Input */}
        <div className="relative glass rounded-full overflow-hidden">
          <div className="flex items-center px-6 py-4">
            <Search className="w-5 h-5 text-white/70 mr-3" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setShowDropdown(true)}
              placeholder="Search city, coordinates, or zip code... 🌍"
              className="flex-1 bg-transparent text-white placeholder-white/50 outline-none"
              disabled={loading}
            />
            {query && (
              <button
                onClick={() => {
                  setQuery('')
                  setResults([])
                }}
                className="p-1 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-4 h-4 text-white/70" />
              </button>
            )}
            <button
              onClick={handleRandomCity}
              className="ml-2 p-2 hover:bg-white/10 rounded-full transition-colors"
              title="Random city"
            >
              <Shuffle className="w-5 h-5 text-yellow-300" />
            </button>
            <button
              onClick={handleGPS}
              className="ml-2 p-2 hover:bg-white/10 rounded-full transition-colors"
              title="Use my location"
            >
              <MapPin className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Dropdown */}
        <AnimatePresence>
          {showDropdown && (query.length >= 2 || recent.length > 0 || favorites.length > 0) && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-0 right-0 mt-2 glass rounded-2xl overflow-hidden z-50"
            >
              {/* Search Results */}
              {results.length > 0 && (
                <div className="p-2">
                  <div className="text-xs text-white/50 px-3 py-2 flex items-center gap-2">
                    <Search className="w-3 h-3" />
                    Results
                  </div>
                  {results.map((result) => (
                    <div
                      key={result.id}
                      className="w-full px-3 py-2 hover:bg-white/10 rounded-lg transition-colors flex items-center justify-between group cursor-pointer"
                      onClick={() => handleSelect(result)}
                    >
                      <div className="flex-1 flex items-center gap-2">
                        <span className="text-2xl">{getFlagEmoji(result.country_code)}</span>
                        <div>
                          <div className="text-white font-medium">
                            {result.name}, {result.country_code}
                          </div>
                          <div className="text-xs text-white/50">
                            {result.latitude.toFixed(2)}, {result.longitude.toFixed(2)}
                            {result.population && ` • Pop: ${(result.population / 1000).toFixed(0)}k`}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleFavorite(result.name)
                        }}
                        className="p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        aria-label={favorites.includes(result.name) ? 'Remove from favorites' : 'Add to favorites'}
                      >
                        <Star
                          className={`w-4 h-4 ${
                            favorites.includes(result.name)
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-white/50'
                          }`}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Favorites */}
              {favorites.length > 0 && query.length < 2 && (
                <div className="p-2 border-t border-white/10">
                  <div className="text-xs text-white/50 px-3 py-2 flex items-center gap-2">
                    <Star className="w-3 h-3" />
                    Favorites
                  </div>
                  <div className="flex flex-wrap gap-2 px-2">
                    {favorites.map((fav) => (
                      <div
                        key={fav}
                        className="flex items-center gap-1 px-3 py-1 rounded-full bg-yellow-400/20 text-white text-sm"
                      >
                        <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                        <span>{fav}</span>
                        <button
                          onClick={() => toggleFavorite(fav)}
                          className="ml-1 p-0.5 hover:bg-white/10 rounded"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Recent */}
              {recent.length > 0 && query.length < 2 && (
                <div className="p-2 border-t border-white/10">
                  <div className="text-xs text-white/50 px-3 py-2 flex items-center gap-2">
                    <Clock className="w-3 h-3" />
                    Recent
                  </div>
                  <div className="flex flex-wrap gap-2 px-2">
                    {recent.map((rec) => (
                      <div
                        key={rec}
                        className="px-3 py-1 rounded-full bg-white/10 text-white text-sm hover:bg-white/20 cursor-pointer transition-colors"
                        onClick={() => handleRecentClick(rec)}
                      >
                        {rec}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
