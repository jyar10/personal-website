'use client'

import { useState, useEffect } from 'react'

export type WeatherCondition = 'clear' | 'clouds' | 'rain' | 'snow' | 'thunderstorm' | 'mist'

export interface WeatherData {
  condition: WeatherCondition
  temperature: number
  description: string
  isNight: boolean
  city: string
  icon: string
}

interface GeoLocation {
  latitude: number
  longitude: number
  city: string
}

const WEATHER_CACHE_KEY = 'weather_data_real'
const WEATHER_CACHE_KEY_SIMULATED = 'weather_data_simulated'
const CACHE_DURATION = 30 * 60 * 1000 // 30 minutes

function getCachedWeather(useRealWeather: boolean): WeatherData | null {
  if (typeof window === 'undefined') return null

  const cacheKey = useRealWeather ? WEATHER_CACHE_KEY : WEATHER_CACHE_KEY_SIMULATED

  try {
    const cached = localStorage.getItem(cacheKey)
    if (!cached) return null

    const { data, timestamp } = JSON.parse(cached)
    if (Date.now() - timestamp > CACHE_DURATION) {
      localStorage.removeItem(cacheKey)
      return null
    }
    return data
  } catch {
    return null
  }
}

function setCachedWeather(data: WeatherData, useRealWeather: boolean): void {
  if (typeof window === 'undefined') return

  const cacheKey = useRealWeather ? WEATHER_CACHE_KEY : WEATHER_CACHE_KEY_SIMULATED

  try {
    localStorage.setItem(cacheKey, JSON.stringify({
      data,
      timestamp: Date.now(),
    }))
  } catch {
    // Ignore storage errors
  }
}

async function getLocationFromIP(): Promise<GeoLocation> {
  // Try multiple IP geolocation services as fallbacks
  const services = [
    {
      url: 'https://ipapi.co/json/',
      parse: (data: { latitude: number; longitude: number; city: string }) => ({
        latitude: data.latitude,
        longitude: data.longitude,
        city: data.city || 'Unknown',
      }),
    },
    {
      url: 'https://ip-api.com/json/',
      parse: (data: { lat: number; lon: number; city: string }) => ({
        latitude: data.lat,
        longitude: data.lon,
        city: data.city || 'Unknown',
      }),
    },
  ]

  for (const service of services) {
    try {
      const response = await fetch(service.url)
      if (response.ok) {
        const data = await response.json()
        return service.parse(data)
      }
    } catch {
      continue
    }
  }

  // Default to a neutral location if all services fail
  return { latitude: 40.7128, longitude: -74.006, city: 'New York' }
}

function mapWeatherCondition(weatherId: number): WeatherCondition {
  // OpenWeatherMap weather condition codes
  // https://openweathermap.org/weather-conditions
  if (weatherId >= 200 && weatherId < 300) return 'thunderstorm'
  if (weatherId >= 300 && weatherId < 600) return 'rain'
  if (weatherId >= 600 && weatherId < 700) return 'snow'
  if (weatherId >= 700 && weatherId < 800) return 'mist'
  if (weatherId === 800) return 'clear'
  if (weatherId > 800) return 'clouds'
  return 'clear'
}

export function useWeather(useRealWeather: boolean = false) {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchWeather() {
      // Check cache first
      const cached = getCachedWeather(useRealWeather)
      if (cached) {
        setWeather(cached)
        setLoading(false)
        return
      }

      try {
        // Get location from IP
        const location = await getLocationFromIP()

        // If not using real weather, use a simulated weather based on time
        if (!useRealWeather) {
          const hour = new Date().getHours()
          const isNight = hour < 6 || hour > 20

          // Simulate weather (can be replaced with actual API call)
          const simulatedWeather: WeatherData = {
            condition: 'clear',
            temperature: 20,
            description: isNight ? 'Clear night' : 'Clear sky',
            isNight,
            city: location.city,
            icon: isNight ? '01n' : '01d',
          }

          setWeather(simulatedWeather)
          setCachedWeather(simulatedWeather, false)
          setLoading(false)
          return
        }

        // Fetch weather from internal API route (keeps API key server-side)
        const weatherUrl = `/api/weather?lat=${location.latitude}&lon=${location.longitude}`
        const weatherResponse = await fetch(weatherUrl)

        if (!weatherResponse.ok) {
          throw new Error('Failed to fetch weather data')
        }

        const weatherData = await weatherResponse.json()
        const weatherId = weatherData.weather[0]?.id || 800
        const icon = weatherData.weather[0]?.icon || '01d'
        const isNight = icon.endsWith('n')

        const data: WeatherData = {
          condition: mapWeatherCondition(weatherId),
          temperature: Math.round(weatherData.main.temp),
          description: weatherData.weather[0]?.description || 'Unknown',
          isNight,
          city: location.city,
          icon,
        }

        setWeather(data)
        setCachedWeather(data, true)
      } catch (err) {
        console.error('Weather fetch error:', err)
        setError(err instanceof Error ? err.message : 'Failed to fetch weather')

        // Set default weather on error
        const hour = new Date().getHours()
        const isNight = hour < 6 || hour > 20
        setWeather({
          condition: 'clear',
          temperature: 20,
          description: 'Clear sky',
          isNight,
          city: 'Unknown',
          icon: isNight ? '01n' : '01d',
        })
      } finally {
        setLoading(false)
      }
    }

    fetchWeather()
  }, [useRealWeather])

  return { weather, loading, error }
}
