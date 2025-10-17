export type Season = 'spring' | 'summer' | 'autumn' | 'winter'

/**
 * Determines the current season based on latitude and current date
 * @param lat Latitude (-90 to 90)
 * @returns Current season ('spring' | 'summer' | 'autumn' | 'winter')
 */
export function getCurrentSeason(lat: number = 0): Season {
  const now = new Date()
  const month = now.getMonth() // 0 = January, 11 = December
  
  // Determine if northern or southern hemisphere
  const isNorthern = lat >= 0
  
  // Adjust month for southern hemisphere (seasons are flipped)
  const adjustedMonth = isNorthern ? month : (month + 6) % 12
  
  // Determine season based on meteorological seasons
  // Spring: March, April, May (months 2, 3, 4)
  // Summer: June, July, August (months 5, 6, 7)
  // Autumn: September, October, November (months 8, 9, 10)
  // Winter: December, January, February (months 11, 0, 1)
  
  if (adjustedMonth >= 2 && adjustedMonth <= 4) {
    return 'spring'
  } else if (adjustedMonth >= 5 && adjustedMonth <= 7) {
    return 'summer'
  } else if (adjustedMonth >= 8 && adjustedMonth <= 10) {
    return 'autumn'
  } else {
    return 'winter'
  }
}

/**
 * Get season emoji
 */
export function getSeasonEmoji(season: Season): string {
  const emojis = {
    spring: '🌸',
    summer: '☀️',
    autumn: '🍂',
    winter: '❄️'
  }
  return emojis[season]
}

/**
 * Get season color palette
 */
export function getSeasonColors(season: Season) {
  const colors = {
    spring: {
      primary: '#FFB6C1',
      secondary: '#98D8E8',
      accent: '#90EE90'
    },
    summer: {
      primary: '#FFD700',
      secondary: '#87CEEB',
      accent: '#FF6347'
    },
    autumn: {
      primary: '#FF8C00',
      secondary: '#CD853F',
      accent: '#8B4513'
    },
    winter: {
      primary: '#E0F7FA',
      secondary: '#B0C4DE',
      accent: '#4682B4'
    }
  }
  return colors[season]
}
