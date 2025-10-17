export interface WeatherCodeData {
  main: string
  description: string
  icon: string
  color: string
}

export const WMO_CODES: Record<number, WeatherCodeData> = {
  // Clear
  0: { main: 'Clear', description: 'Clear sky', icon: '☀️', color: '#FDB813' },
  
  // Cloudy
  1: { main: 'Clouds', description: 'Mainly clear', icon: '🌤️', color: '#94C5F8' },
  2: { main: 'Clouds', description: 'Partly cloudy', icon: '⛅', color: '#87CEEB' },
  3: { main: 'Clouds', description: 'Overcast', icon: '☁️', color: '#B0C4DE' },
  
  // Fog
  45: { main: 'Fog', description: 'Fog', icon: '🌫️', color: '#D3D3D3' },
  48: { main: 'Fog', description: 'Depositing rime fog', icon: '🌫️', color: '#C0C0C0' },
  
  // Drizzle
  51: { main: 'Drizzle', description: 'Light drizzle', icon: '🌦️', color: '#87CEEB' },
  53: { main: 'Drizzle', description: 'Moderate drizzle', icon: '🌦️', color: '#5F9EA0' },
  55: { main: 'Drizzle', description: 'Dense drizzle', icon: '🌧️', color: '#4682B4' },
  56: { main: 'Drizzle', description: 'Freezing drizzle (light)', icon: '🌧️', color: '#00CED1' },
  57: { main: 'Drizzle', description: 'Freezing drizzle (dense)', icon: '🌧️', color: '#008B8B' },
  
  // Rain
  61: { main: 'Rain', description: 'Slight rain', icon: '🌧️', color: '#4682B4' },
  63: { main: 'Rain', description: 'Moderate rain', icon: '🌧️', color: '#1E90FF' },
  65: { main: 'Rain', description: 'Heavy rain', icon: '🌧️', color: '#0000CD' },
  66: { main: 'Rain', description: 'Freezing rain (light)', icon: '🌨️', color: '#4169E1' },
  67: { main: 'Rain', description: 'Freezing rain (heavy)', icon: '🌨️', color: '#000080' },
  
  // Snow
  71: { main: 'Snow', description: 'Slight snow', icon: '🌨️', color: '#E0FFFF' },
  73: { main: 'Snow', description: 'Moderate snow', icon: '❄️', color: '#B0E0E6' },
  75: { main: 'Snow', description: 'Heavy snow', icon: '❄️', color: '#87CEEB' },
  77: { main: 'Snow', description: 'Snow grains', icon: '🌨️', color: '#ADD8E6' },
  
  // Showers
  80: { main: 'Rain', description: 'Slight rain showers', icon: '🌦️', color: '#87CEEB' },
  81: { main: 'Rain', description: 'Moderate rain showers', icon: '🌧️', color: '#4682B4' },
  82: { main: 'Rain', description: 'Violent rain showers', icon: '⛈️', color: '#191970' },
  85: { main: 'Snow', description: 'Slight snow showers', icon: '🌨️', color: '#B0E0E6' },
  86: { main: 'Snow', description: 'Heavy snow showers', icon: '❄️', color: '#87CEEB' },
  
  // Thunderstorm
  95: { main: 'Thunderstorm', description: 'Thunderstorm', icon: '⛈️', color: '#483D8B' },
  96: { main: 'Thunderstorm', description: 'Thunderstorm with slight hail', icon: '⛈️', color: '#2F4F4F' },
  99: { main: 'Thunderstorm', description: 'Thunderstorm with heavy hail', icon: '⛈️', color: '#000000' }
}

export function getWeatherData(code: number): WeatherCodeData {
  return WMO_CODES[code] || { main: 'Unknown', description: 'Unknown', icon: '🌡️', color: '#808080' }
}

export function getWeatherPenalty(code: number): number {
  if ([0].includes(code)) return 0        // Clear
  if ([1, 2].includes(code)) return 1     // Partly cloudy
  if ([3].includes(code)) return 2        // Cloudy
  if ([45, 48].includes(code)) return 3   // Fog
  if ([51, 53, 55].includes(code)) return 4  // Drizzle
  if ([61, 63].includes(code)) return 5   // Light/moderate rain
  if ([65, 80, 81, 82].includes(code)) return 7  // Heavy rain
  if ([71, 73, 75].includes(code)) return 6  // Snow
  if ([95, 96, 99].includes(code)) return 9  // Thunderstorm
  return 3
}
