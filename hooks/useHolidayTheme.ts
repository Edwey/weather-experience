import { useMemo } from 'react'

export type Holiday = 'christmas' | 'halloween' | 'valentine' | 'newyear' | 'easter' | 'thanksgiving' | null

export function useHolidayTheme(): { holiday: Holiday; emoji: string; theme: string } {
  const holidayInfo = useMemo(() => {
    const now = new Date()
    const month = now.getMonth() + 1
    const day = now.getDate()

    // Christmas season (Dec 15 - Dec 26)
    if (month === 12 && day >= 15 && day <= 26) {
      return {
        holiday: 'christmas' as Holiday,
        emoji: '🎄',
        theme: 'from-red-600 via-green-600 to-white'
      }
    }

    // Halloween (Oct 25 - Oct 31)
    if (month === 10 && day >= 25) {
      return {
        holiday: 'halloween' as Holiday,
        emoji: '🎃',
        theme: 'from-orange-600 via-purple-900 to-black'
      }
    }

    // Valentine's Day (Feb 13-15)
    if (month === 2 && day >= 13 && day <= 15) {
      return {
        holiday: 'valentine' as Holiday,
        emoji: '❤️',
        theme: 'from-pink-400 via-red-500 to-rose-600'
      }
    }

    // New Year (Dec 31 - Jan 2)
    if ((month === 12 && day === 31) || (month === 1 && day <= 2)) {
      return {
        holiday: 'newyear' as Holiday,
        emoji: '🎆',
        theme: 'from-yellow-400 via-purple-500 to-blue-600'
      }
    }

    // Easter (April approximation)
    if (month === 4 && day >= 10 && day <= 20) {
      return {
        holiday: 'easter' as Holiday,
        emoji: '🐰',
        theme: 'from-yellow-300 via-pink-300 to-purple-300'
      }
    }

    // Thanksgiving (Late November - US)
    if (month === 11 && day >= 22 && day <= 28) {
      return {
        holiday: 'thanksgiving' as Holiday,
        emoji: '🦃',
        theme: 'from-orange-700 via-amber-600 to-yellow-600'
      }
    }

    return { holiday: null, emoji: '', theme: '' }
  }, [])

  return holidayInfo
}
