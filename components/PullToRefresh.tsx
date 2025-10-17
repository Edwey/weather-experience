'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { RefreshCw } from 'lucide-react'
import { usePullToRefresh } from '@/hooks/usePullToRefresh'
import { useHaptic } from '@/hooks/useHaptic'
import { useEffect, useRef } from 'react'

interface PullToRefreshProps {
  onRefresh: () => Promise<void>
}

export default function PullToRefresh({ onRefresh }: PullToRefreshProps) {
  const haptic = useHaptic()
  const hasTriggeredHaptic = useRef(false)

  const { pullDistance, isRefreshing, shouldTrigger } = usePullToRefresh({
    onRefresh: async () => {
      haptic.refresh()
      await onRefresh()
    },
    threshold: 80
  })

  // Trigger haptic when threshold is reached
  useEffect(() => {
    if (shouldTrigger && !hasTriggeredHaptic.current) {
      haptic.success()
      hasTriggeredHaptic.current = true
    } else if (!shouldTrigger) {
      hasTriggeredHaptic.current = false
    }
  }, [shouldTrigger, haptic])

  const progress = Math.min(pullDistance / 80, 1)
  const showIndicator = pullDistance > 0 || isRefreshing

  return (
    <AnimatePresence>
      {showIndicator && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none"
          style={{ transform: `translateY(${Math.min(pullDistance, 100)}px)` }}
        >
          <div className="glass rounded-b-2xl px-6 py-3 shadow-lg">
            <motion.div
              animate={{
                rotate: isRefreshing ? 360 : progress * 360
              }}
              transition={{
                duration: isRefreshing ? 1 : 0,
                repeat: isRefreshing ? Infinity : 0,
                ease: 'linear'
              }}
              className="flex items-center justify-center"
            >
              <RefreshCw
                className={`w-6 h-6 ${
                  shouldTrigger ? 'text-green-400' : 'text-white'
                }`}
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs text-white/80 mt-1 text-center"
            >
              {isRefreshing ? 'Refreshing...' : shouldTrigger ? 'Release to refresh' : 'Pull to refresh'}
            </motion.div>

            {/* Progress Bar */}
            <div className="w-32 h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
