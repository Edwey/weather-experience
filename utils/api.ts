import type { WeatherResponse, GeocodingResponse, LocationResult } from '@/types/weather'

const OPEN_METEO_BASE = 'https://api.open-meteo.com/v1'
const GEOCODING_BASE = 'https://geocoding-api.open-meteo.com/v1'

export async function searchLocations(query: string): Promise<LocationResult[]> {
  try {
    const params = new URLSearchParams({
      name: query,
      count: '5',
      language: 'en',
      format: 'json'
    })
    
    const response = await fetch(`${GEOCODING_BASE}/search?${params}`)
    if (!response.ok) throw new Error('Geocoding failed')
    
    const data: GeocodingResponse = await response.json()
    return data.results || []
  } catch (error) {
    console.error('Location search error:', error)
    return []
  }
}

export async function reverseGeocode(lat: number, lon: number): Promise<string> {
  // Return formatted coordinates instead
  return `${lat.toFixed(2)}°, ${lon.toFixed(2)}°`
}

export async function fetchWeatherData(
  lat: number,
  lon: number,
  forecastDays: number = 7
): Promise<WeatherResponse | null> {
  const maxRetries = 3
  let lastError: Error | null = null

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const params = new URLSearchParams({
        latitude: lat.toString(),
        longitude: lon.toString(),
        current: [
          'temperature_2m',
          'relative_humidity_2m',
          'apparent_temperature',
          'is_day',
          'precipitation',
          'rain',
          'showers',
          'snowfall',
          'weather_code',
          'cloud_cover',
          'pressure_msl',
          'surface_pressure',
          'wind_speed_10m',
          'wind_direction_10m',
          'wind_gusts_10m'
        ].join(','),
        hourly: [
          'temperature_2m',
          'relative_humidity_2m',
          'apparent_temperature',
          'precipitation_probability',
          'precipitation',
          'rain',
          'showers',
          'snowfall',
          'weather_code',
          'cloud_cover',
          'visibility',
          'wind_speed_10m',
          'wind_direction_10m',
          'wind_gusts_10m',
          'uv_index'
        ].join(','),
        daily: [
          'weather_code',
          'temperature_2m_max',
          'temperature_2m_min',
          'apparent_temperature_max',
          'apparent_temperature_min',
          'sunrise',
          'sunset',
          'daylight_duration',
          'sunshine_duration',
          'uv_index_max',
          'precipitation_sum',
          'rain_sum',
          'showers_sum',
          'snowfall_sum',
          'precipitation_hours',
          'precipitation_probability_max',
          'precipitation_probability_min',
          'precipitation_probability_mean',
          'wind_speed_10m_max',
          'wind_gusts_10m_max',
          'wind_direction_10m_dominant'
        ].join(','),
        timezone: 'auto',
        forecast_days: forecastDays.toString()
      })
      
      const url = `${OPEN_METEO_BASE}/forecast?${params}`
      console.log(`Fetching weather data (attempt ${attempt}/${maxRetries}):`, url)
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Accept': 'application/json'
        },
        signal: AbortSignal.timeout(10000) // 10 second timeout
      })
      
      if (!response.ok) {
        throw new Error(`Weather fetch failed with status: ${response.status} ${response.statusText}`)
      }
      
      const data: WeatherResponse = await response.json()
      console.log('Weather data fetched successfully')
      return data
    } catch (error) {
      lastError = error as Error
      console.error(`Weather fetch attempt ${attempt}/${maxRetries} failed:`, error)
      
      // Don't retry on timeout or network errors if it's the last attempt
      if (attempt < maxRetries) {
        console.log(`Retrying in ${attempt} second(s)...`)
        await new Promise(resolve => setTimeout(resolve, attempt * 1000))
      }
    }
  }
  
  // All retries failed
  console.error('All weather fetch attempts failed. Last error:', lastError)
  alert(`Failed to fetch weather data: ${lastError?.message || 'Unknown error'}. Please check your internet connection.`)
  return null
}

export async function getCurrentLocation(): Promise<{ lat: number; lon: number } | null> {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve(null)
      return
    }
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lon: position.coords.longitude
        })
      },
      () => resolve(null),
      { enableHighAccuracy: true, timeout: 10000 }
    )
  })
}
