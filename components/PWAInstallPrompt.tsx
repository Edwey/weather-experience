'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, X, Smartphone } from 'lucide-react'
import { usePWA } from '@/hooks/usePWA'

export default function PWAInstallPrompt() {
  const { isInstallable, isInstalled, installApp } = usePWA()
  const [isDismissed, setIsDismissed] = useState(false)

  const handleInstall = async () => {
    const installed = await installApp()
    if (installed) {
      setIsDismissed(true)
    }
  }

  const handleDismiss = () => {
    setIsDismissed(true)
    // Remember dismissal for 7 days
    localStorage.setItem('pwa-dismissed', Date.now().toString())
  }

  // Don't show if dismissed recently (7 days)
  if (typeof window !== 'undefined') {
    const dismissedTime = localStorage.getItem('pwa-dismissed')
    if (dismissedTime) {
      const daysSince = (Date.now() - parseInt(dismissedTime)) / (1000 * 60 * 60 * 24)
      if (daysSince < 7) {
        return null
      }
    }
  }

  if (!isInstallable || isDismissed || isInstalled) {
    return null
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ type: 'spring', damping: 25 }}
        className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 z-[100]"
      >
        <div className="glass rounded-2xl p-4 shadow-2xl border border-white/20">
          <button
            onClick={handleDismiss}
            className="absolute -top-2 -right-2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors group"
          >
            <X className="w-4 h-4 text-gray-700 group-hover:rotate-90 transition-transform" />
          </button>

          <div className="flex items-start gap-4">
            <motion.div
              animate={{ 
                y: [0, -5, 0],
                rotate: [0, -5, 5, 0]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex-shrink-0"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
            </motion.div>

            <div className="flex-1 min-w-0">
              <h3 className="text-white font-bold text-lg mb-1">
                Install Weather Experience
              </h3>
              <p className="text-white/70 text-sm mb-3">
                Get instant access with offline support. Works like a native app!
              </p>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleInstall}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-shadow"
              >
                <Download className="w-4 h-4" />
                Install App
              </motion.button>

              <div className="flex items-center gap-2 mt-2 text-xs text-white/50">
                <span>✨ Offline support</span>
                <span>•</span>
                <span>⚡ Faster loading</span>
                <span>•</span>
                <span>📱 Home screen</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
