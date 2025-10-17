'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Info, X } from 'lucide-react'

export default function ForecastExplainer() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Info Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-1 text-white/60 hover:text-white text-xs transition-colors"
      >
        <Info className="w-4 h-4" />
        Why do forecasts differ?
      </button>

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            />

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="glass rounded-3xl p-8 m-4">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-2">
                      Understanding Weather Forecasts
                    </h2>
                    <p className="text-white/70 text-sm">
                      Why different sections show different data
                    </p>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5 text-white" />
                  </button>
                </div>

                {/* Content */}
                <div className="space-y-6">
                  {/* Current vs Daily */}
                  <div className="bg-white/5 rounded-xl p-4">
                    <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                      🎯 Current Conditions vs Daily Forecast
                    </h3>
                    <div className="space-y-3 text-sm text-white/80">
                      <div className="flex gap-3">
                        <div className="text-2xl">🌤️</div>
                        <div>
                          <div className="font-semibold text-white">Current Conditions (Hero Section)</div>
                          <div className="text-white/60">
                            • Shows weather RIGHT NOW (e.g., 3:00 PM)<br/>
                            • Current temperature at this moment<br/>
                            • Current weather code (what's happening now)<br/>
                            • Updates continuously from weather stations
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <div className="text-2xl">📅</div>
                        <div>
                          <div className="font-semibold text-white">Daily Forecast (7-Day Gallery)</div>
                          <div className="text-white/60">
                            • <strong>Today:</strong> Shows dominant weather from current hour onwards<br/>
                            • <strong>Future days:</strong> Shows dominant weather for daylight hours (6 AM - 9 PM)<br/>
                            • Min/Max temperatures (overnight to next night)<br/>
                            • <strong>Click any day</strong> to see hour-by-hour breakdown
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Example */}
                  <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4">
                    <h3 className="text-white font-bold mb-3">💡 Example</h3>
                    <div className="text-sm text-white/80 space-y-2">
                      <p><strong>Current (3:00 PM):</strong> 18°C, Clear Sky ☀️</p>
                      <p><strong>Today's Full Day Forecast:</strong> Min 12°C, Max 22°C, Partly Cloudy ⛅</p>
                      <p className="text-white/60 mt-2">
                        ⚠️ These are BOTH correct! The current temp is 18°C right now, but the full day 
                        ranges from 12°C (overnight) to 22°C (peak afternoon). The sky might be clear now, 
                        but clouds are expected later, so the dominant condition is "Partly Cloudy."
                      </p>
                    </div>
                  </div>

                  {/* Why Weather Code Differs */}
                  <div className="bg-white/5 rounded-xl p-4">
                    <h3 className="text-white font-bold mb-3">🌦️ Why Weather Codes Differ</h3>
                    <ul className="text-sm text-white/80 space-y-2 list-disc list-inside">
                      <li><strong>Current Code:</strong> Actual observation from weather station right now</li>
                      <li><strong>Daily Code:</strong> Most representative/dominant condition for the entire day</li>
                      <li><strong>Example:</strong> Morning fog → afternoon clear → evening rain = Daily code might be "Rain" even though it's clear at noon</li>
                    </ul>
                  </div>

                  {/* Temperature Differences */}
                  <div className="bg-white/5 rounded-xl p-4">
                    <h3 className="text-white font-bold mb-3">🌡️ Why Temperatures Differ</h3>
                    <ul className="text-sm text-white/80 space-y-2 list-disc list-inside">
                      <li><strong>Current Temp:</strong> Real-time measurement (e.g., 15°C at 10 AM)</li>
                      <li><strong>Daily Min/Max:</strong> Coldest point (usually 6 AM) to warmest (usually 2-4 PM)</li>
                      <li><strong>Average:</strong> (Min + Max) / 2 ≠ Current temp in most cases</li>
                    </ul>
                  </div>

                  {/* Data Sources */}
                  <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4">
                    <h3 className="text-white font-bold mb-3">✅ Data Accuracy</h3>
                    <div className="text-sm text-white/80 space-y-2">
                      <p><strong>All data is accurate and from Open-Meteo API:</strong></p>
                      <ul className="list-disc list-inside mt-2 space-y-1 text-white/60">
                        <li>Current conditions: Real-time observations</li>
                        <li>Hourly forecast: Next 168 hours (7 days)</li>
                        <li>Daily forecast: Next 16 days aggregated</li>
                        <li>Updates: Every 6 hours from ECMWF model</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Close Button */}
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-full mt-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-colors font-semibold"
                >
                  Got it!
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
