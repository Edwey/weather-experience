'use client'

import { motion } from 'framer-motion'
import { convertTemp, getTempSymbol } from '@/utils/units'
import type { TempUnit } from '@/utils/units'

interface OutfitRecommenderProps {
  temp: number
  weatherCode: number
  unit: TempUnit
}

export default function OutfitRecommender({ temp, weatherCode, unit }: OutfitRecommenderProps) {
  const displayTemp = convertTemp(temp, unit)
  
  const getOutfit = () => {
    const tempC = temp // Original is in Celsius
    const isRaining = [51,53,55,56,57,61,63,65,66,67,80,81,82].includes(weatherCode)
    const isSnowing = [71,73,75,77,85,86].includes(weatherCode)
    
    if (tempC < 0) {
      return {
        title: 'Bundle Up! ❄️',
        items: ['Heavy winter coat 🧥', 'Thermal layers 🥼', 'Gloves 🧤', 'Warm hat 🎩', 'Scarf 🧣', 'Winter boots 🥾'],
        activity: 'Perfect for: Hot chocolate by the fireplace ☕',
        color: 'from-blue-600 to-cyan-400'
      }
    } else if (tempC < 10) {
      return {
        title: 'Layer Up! 🍂',
        items: ['Jacket 🧥', 'Sweater 🧶', 'Long pants 👖', 'Closed shoes 👞', isRaining ? 'Umbrella ☂️' : ''],
        activity: 'Perfect for: Autumn walks 🍁',
        color: 'from-orange-500 to-yellow-500'
      }
    } else if (tempC < 20) {
      return {
        title: 'Comfortable Weather! 🌤️',
        items: ['Light jacket 🧥', 'Long sleeve shirt 👔', 'Jeans 👖', 'Sneakers 👟', isRaining ? 'Light rain jacket 🌧️' : ''],
        activity: 'Perfect for: Outdoor activities 🚶',
        color: 'from-green-500 to-teal-400'
      }
    } else if (tempC < 30) {
      return {
        title: 'Perfect Day! ☀️',
        items: ['T-shirt 👕', 'Shorts or light pants 🩳', 'Sunglasses 🕶️', 'Sunscreen 🧴', 'Hat 🧢'],
        activity: 'Perfect for: Beach day or picnic 🏖️',
        color: 'from-yellow-400 to-orange-400'
      }
    } else {
      return {
        title: 'Stay Cool! 🔥',
        items: ['Light breathable clothes 👕', 'Shorts 🩳', 'Sandals 🩴', 'Sunscreen 🧴', 'Water bottle 💧', 'Sun hat 👒'],
        activity: 'Perfect for: Pool time or air-conditioned spaces 🏊',
        color: 'from-red-500 to-orange-600'
      }
    }
  }

  const outfit = getOutfit()

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-8"
    >
      <h2 className="text-3xl font-bold text-white text-center mb-6">
        👔 Outfit Recommender
      </h2>

      <motion.div
        whileHover={{ scale: 1.02 }}
        className="glass rounded-2xl p-8 relative overflow-hidden"
      >
        {/* Background gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${outfit.color} opacity-20`} />
        
        <div className="relative z-10">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-white mb-2">{outfit.title}</h3>
            <p className="text-white/80">Current temperature: {displayTemp}°{getTempSymbol(unit)}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Outfit Items */}
            <div>
              <h4 className="text-white font-semibold mb-3">What to wear:</h4>
              <div className="space-y-2">
                {outfit.items.filter(Boolean).map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-2 text-white bg-white/10 rounded-lg px-4 py-2"
                  >
                    <span className="w-2 h-2 bg-white rounded-full" />
                    {item}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Activity Suggestion */}
            <div className="flex flex-col justify-center items-center text-center">
              <div className="text-6xl mb-4">
                {outfit.activity.includes('fireplace') && '☕'}
                {outfit.activity.includes('walks') && '🍁'}
                {outfit.activity.includes('activities') && '🚶'}
                {outfit.activity.includes('Beach') && '🏖️'}
                {outfit.activity.includes('Pool') && '🏊'}
              </div>
              <p className="text-white text-lg font-medium">{outfit.activity}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
