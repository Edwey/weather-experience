'use client'

type HapticType = 'light' | 'medium' | 'heavy' | 'success' | 'warning' | 'error'

export function useHaptic() {
  const vibrate = (type: HapticType = 'light') => {
    // Check if vibration API is supported
    if (!('vibrate' in navigator)) {
      return
    }

    // Check if user has allowed haptics (not disabled in settings)
    const patterns: Record<HapticType, number | number[]> = {
      light: 10,
      medium: 20,
      heavy: 50,
      success: [10, 50, 10],
      warning: [20, 100, 20],
      error: [50, 100, 50, 100, 50]
    }

    try {
      navigator.vibrate(patterns[type])
    } catch (error) {
      console.error('Haptic feedback failed:', error)
    }
  }

  // Specialized haptic functions
  const haptics = {
    light: () => vibrate('light'),
    medium: () => vibrate('medium'),
    heavy: () => vibrate('heavy'),
    success: () => vibrate('success'),
    warning: () => vibrate('warning'),
    error: () => vibrate('error'),
    
    // Context-specific
    tap: () => vibrate('light'),
    buttonPress: () => vibrate('medium'),
    toggle: () => vibrate('light'),
    notification: () => vibrate('success'),
    refresh: () => vibrate('medium'),
    swipe: () => vibrate('light')
  }

  return haptics
}
