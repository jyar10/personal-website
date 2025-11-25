'use client'

import { useEffect, useState, useRef, useMemo } from 'react'

import { cn } from '@/lib/utils/cn'
import { useWeather, type WeatherCondition } from '@/lib/hooks'

// Night override: null = auto (from API), true = force night, false = force day
type NightOverride = boolean | null

interface WeatherBackgroundProps {
  className?: string
  useRealWeather?: boolean
  showControls?: boolean
  compact?: boolean
  // External control props for when controls are rendered outside
  externalControls?: {
    useFahrenheit: boolean
    setUseFahrenheit: (value: boolean) => void
    conditionOverride: WeatherCondition | null
    setConditionOverride: (value: WeatherCondition | null) => void
    nightOverride: NightOverride
    setNightOverride: (value: NightOverride) => void
  }
}

export const WEATHER_CONDITIONS: WeatherCondition[] = ['clear', 'clouds', 'rain', 'snow', 'thunderstorm', 'mist']

// Weather element interfaces
interface CloudElement {
  id: number
  x: number
  y: number
  scale: number
  opacity: number
  speed: number
  layer: number // 0 = far, 1 = mid, 2 = near
}

interface RainDrop {
  id: number
  x: number
  delay: number
  duration: number
  opacity: number
}

interface Snowflake {
  id: number
  x: number
  delay: number
  duration: number
  size: number
  opacity: number
  sway: number
}

interface Star {
  id: number
  x: number
  y: number
  size: number
  opacity: number
  twinkleDelay: number
}

// Cloud SVG component
function Cloud({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      viewBox="0 0 100 50"
      fill="currentColor"
      className={className}
      style={style}
    >
      <ellipse cx="25" cy="35" rx="20" ry="15" />
      <ellipse cx="50" cy="30" rx="25" ry="20" />
      <ellipse cx="75" cy="35" rx="20" ry="15" />
      <ellipse cx="40" cy="20" rx="18" ry="15" />
      <ellipse cx="60" cy="22" rx="16" ry="13" />
    </svg>
  )
}

// Sun component with rays
function Sun({ isVisible, compact }: { isVisible: boolean; compact?: boolean }) {
  if (!isVisible) return null

  const sizeClass = compact
    ? "h-10 w-10 sm:h-12 sm:w-12"
    : "h-32 w-32 sm:h-40 sm:w-40"
  const rayWidth = compact ? "w-3" : "w-12"

  return (
    <div className={cn("absolute right-[10%] top-[10%]", sizeClass)}>
      {/* Sun glow */}
      <div className="absolute inset-0 animate-pulse rounded-full bg-yellow-300/30 blur-xl" />
      {/* Sun body */}
      <div className="absolute inset-1 rounded-full bg-gradient-to-br from-yellow-200 via-yellow-300 to-orange-300 shadow-lg shadow-yellow-300/50" />
      {/* Sun rays */}
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className={cn("absolute left-1/2 top-1/2 h-0.5 origin-left -translate-y-1/2 bg-gradient-to-r from-yellow-300/60 to-transparent", rayWidth)}
          style={{ transform: `translateY(-50%) rotate(${i * 45}deg)` }}
        />
      ))}
    </div>
  )
}

// Moon component
function Moon({ isVisible, compact }: { isVisible: boolean; compact?: boolean }) {
  if (!isVisible) return null

  const sizeClass = compact
    ? "h-8 w-8 sm:h-10 sm:w-10"
    : "h-24 w-24 sm:h-32 sm:w-32"

  return (
    <div className={cn("absolute right-[10%] top-[10%]", sizeClass)}>
      {/* Moon glow */}
      <div className="absolute inset-0 rounded-full bg-slate-200/20 blur-xl" />
      {/* Moon body */}
      <div className="absolute inset-0.5 rounded-full bg-gradient-to-br from-slate-100 via-slate-200 to-slate-300 shadow-lg shadow-slate-300/30" />
      {/* Craters - only show in non-compact mode */}
      {!compact && (
        <>
          <div className="absolute left-[20%] top-[30%] h-4 w-4 rounded-full bg-slate-300/50" />
          <div className="absolute left-[50%] top-[50%] h-3 w-3 rounded-full bg-slate-300/40" />
          <div className="absolute left-[35%] top-[65%] h-2 w-2 rounded-full bg-slate-300/30" />
        </>
      )}
    </div>
  )
}

// Stars component for night sky
function Stars({ stars }: { stars: Star[] }) {
  return (
    <div className="absolute inset-0">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            opacity: star.opacity,
            animationDelay: `${star.twinkleDelay}s`,
          }}
        />
      ))}
    </div>
  )
}

// Clouds layer component
function CloudsLayer({
  clouds,
  scrollY,
  compact,
}: {
  clouds: CloudElement[]
  scrollY: number
  compact?: boolean
}) {
  const layerSpeeds = [0.05, 0.15, 0.25] // Parallax speeds for each layer
  const baseSize = compact ? 25 : 80

  return (
    <>
      {clouds.map((cloud) => {
        const parallaxOffset = scrollY * layerSpeeds[cloud.layer]
        const layerClasses = [
          'text-slate-300/40 dark:text-slate-600/30', // Far
          'text-slate-400/50 dark:text-slate-500/40', // Mid
          'text-slate-500/60 dark:text-slate-400/50', // Near
        ]

        return (
          <Cloud
            key={cloud.id}
            className={cn('absolute transition-transform duration-100', layerClasses[cloud.layer])}
            style={{
              left: `${cloud.x}%`,
              top: `${cloud.y - parallaxOffset}%`,
              width: `${baseSize * cloud.scale}px`,
              opacity: cloud.opacity,
              animation: `drift ${cloud.speed}s linear infinite`,
            }}
          />
        )
      })}
    </>
  )
}

// Rain effect component
function Rain({ drops, intensity, compact }: { drops: RainDrop[]; intensity: number; compact?: boolean }) {
  const dropCount = compact ? Math.floor(drops.length * intensity * 0.3) : Math.floor(drops.length * intensity)
  const heightClass = compact ? "h-3" : "h-8"

  return (
    <div className="absolute inset-0 overflow-hidden">
      {drops.slice(0, dropCount).map((drop) => (
        <div
          key={drop.id}
          className={cn("absolute top-0 w-px bg-gradient-to-b from-transparent via-blue-400/60 to-blue-400/80 dark:via-blue-300/40 dark:to-blue-300/60", heightClass)}
          style={{
            left: `${drop.x}%`,
            opacity: drop.opacity,
            animation: `rain ${drop.duration}s linear infinite`,
            animationDelay: `${drop.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

// Snow effect component
function Snow({ flakes, compact }: { flakes: Snowflake[]; compact?: boolean }) {
  const flakeCount = compact ? Math.floor(flakes.length * 0.4) : flakes.length
  const sizeMultiplier = compact ? 0.5 : 1

  return (
    <div className="absolute inset-0 overflow-hidden">
      {flakes.slice(0, flakeCount).map((flake) => (
        <div
          key={flake.id}
          className="absolute top-0 rounded-full bg-white"
          style={{
            left: `${flake.x}%`,
            width: flake.size * sizeMultiplier,
            height: flake.size * sizeMultiplier,
            opacity: flake.opacity,
            animation: `snow ${flake.duration}s linear infinite`,
            animationDelay: `${flake.delay}s`,
            // Add horizontal sway
            '--sway': `${flake.sway * sizeMultiplier}px`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  )
}

// Lightning effect for thunderstorms
function Lightning({ active }: { active: boolean }) {
  const [flash, setFlash] = useState(false)

  useEffect(() => {
    if (!active) return

    const triggerLightning = () => {
      setFlash(true)
      setTimeout(() => setFlash(false), 100)
      setTimeout(() => {
        setFlash(true)
        setTimeout(() => setFlash(false), 50)
      }, 150)
    }

    // Random lightning flashes
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        triggerLightning()
      }
    }, 3000)

    return () => clearInterval(interval)
  }, [active])

  if (!flash) return null

  return (
    <div className="absolute inset-0 bg-white/30 transition-opacity duration-75" />
  )
}

// Mist/Fog effect
function Mist() {
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-0 animate-drift-slow bg-gradient-to-r from-transparent via-slate-300/30 to-transparent dark:via-slate-500/20" />
      <div
        className="absolute inset-0 animate-drift-slow bg-gradient-to-r from-transparent via-slate-400/20 to-transparent dark:via-slate-600/15"
        style={{ animationDelay: '-10s', animationDuration: '25s' }}
      />
    </div>
  )
}

// Generate random elements
function generateClouds(count: number): CloudElement[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 120 - 10, // Allow clouds to start off-screen
    y: Math.random() * 40 + 5,
    scale: Math.random() * 0.5 + 0.5,
    opacity: Math.random() * 0.3 + 0.3,
    speed: Math.random() * 40 + 60,
    layer: Math.floor(Math.random() * 3),
  }))
}

function generateRainDrops(count: number): RainDrop[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 2,
    duration: Math.random() * 0.5 + 0.5,
    opacity: Math.random() * 0.5 + 0.3,
  }))
}

function generateSnowflakes(count: number): Snowflake[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 5,
    duration: Math.random() * 5 + 5,
    size: Math.random() * 4 + 2,
    opacity: Math.random() * 0.6 + 0.4,
    sway: Math.random() * 30 + 10,
  }))
}

function generateStars(count: number): Star[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 60,
    size: Math.random() * 2 + 1,
    opacity: Math.random() * 0.6 + 0.4,
    twinkleDelay: Math.random() * 3,
  }))
}

// Sky gradient based on weather and time
function getSkyGradient(condition: WeatherCondition, isNight: boolean): string {
  if (isNight) {
    switch (condition) {
      case 'clear':
        return 'from-slate-900 via-indigo-950 to-slate-900'
      case 'clouds':
        return 'from-slate-800 via-slate-900 to-slate-800'
      case 'rain':
      case 'thunderstorm':
        return 'from-slate-900 via-slate-800 to-slate-900'
      case 'snow':
        return 'from-slate-700 via-slate-800 to-slate-700'
      case 'mist':
        return 'from-slate-700 via-slate-800 to-slate-700'
      default:
        return 'from-slate-900 via-slate-800 to-slate-900'
    }
  }

  switch (condition) {
    case 'clear':
      return 'from-sky-300 via-sky-400 to-blue-500'
    case 'clouds':
      return 'from-slate-300 via-slate-400 to-slate-500'
    case 'rain':
      return 'from-slate-400 via-slate-500 to-slate-600'
    case 'thunderstorm':
      return 'from-slate-600 via-slate-700 to-slate-800'
    case 'snow':
      return 'from-slate-200 via-slate-300 to-slate-400'
    case 'mist':
      return 'from-slate-300 via-slate-400 to-slate-400'
    default:
      return 'from-sky-300 via-sky-400 to-blue-500'
  }
}

export function WeatherBackground({ className, useRealWeather = false, showControls = false, compact = false, externalControls }: WeatherBackgroundProps) {
  const { weather, loading } = useWeather(useRealWeather)
  const [scrollY, setScrollY] = useState(0)
  const [mounted, setMounted] = useState(false)
  const [internalUseFahrenheit, setInternalUseFahrenheit] = useState(false)
  const [internalConditionOverride, setInternalConditionOverride] = useState<WeatherCondition | null>(null)
  const [internalNightOverride, setInternalNightOverride] = useState<NightOverride>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  // Prevent hydration mismatch by only rendering dynamic content after mount
  useEffect(() => {
    setMounted(true)
     
  }, [])

  // Use external controls if provided, otherwise use internal state
  const useFahrenheit = externalControls?.useFahrenheit ?? internalUseFahrenheit
  const setUseFahrenheit = externalControls?.setUseFahrenheit ?? setInternalUseFahrenheit
  const conditionOverride = externalControls?.conditionOverride ?? internalConditionOverride
  const setConditionOverride = externalControls?.setConditionOverride ?? setInternalConditionOverride
  const nightOverride = externalControls?.nightOverride ?? internalNightOverride
  const setNightOverride = externalControls?.setNightOverride ?? setInternalNightOverride

  // Generate weather elements - fewer for compact mode
  const clouds = useMemo(() => generateClouds(compact ? 4 : 8), [compact])
  const rainDrops = useMemo(() => generateRainDrops(compact ? 30 : 100), [compact])
  const snowflakes = useMemo(() => generateSnowflakes(compact ? 20 : 50), [compact])
  const stars = useMemo(() => generateStars(compact ? 20 : 50), [compact])

  // Handle scroll for parallax effect
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY * 0.1)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Cycle through weather conditions
  const cycleWeather = () => {
    const currentIndex = conditionOverride
      ? WEATHER_CONDITIONS.indexOf(conditionOverride)
      : WEATHER_CONDITIONS.indexOf(weather?.condition || 'clear')
    const nextIndex = (currentIndex + 1) % WEATHER_CONDITIONS.length
    setConditionOverride(WEATHER_CONDITIONS[nextIndex])
  }

  // Cycle through day/night: auto -> day -> night -> auto
  const cycleNight = () => {
    if (nightOverride === null) {
      setNightOverride(false) // auto -> day
    } else if (nightOverride === false) {
      setNightOverride(true) // day -> night
    } else {
      setNightOverride(null) // night -> auto
    }
  }

  // Get display label for night override
  const getNightLabel = () => {
    if (nightOverride === null) return 'auto'
    return nightOverride ? 'night' : 'day'
  }

  // Temperature conversion
  const celsiusToFahrenheit = (c: number) => Math.round((c * 9/5) + 32)
  const displayTemp = weather?.temperature
    ? useFahrenheit
      ? `${celsiusToFahrenheit(weather.temperature)}°F`
      : `${weather.temperature}°C`
    : ''

  // Use override if set, otherwise use actual weather
  const condition: WeatherCondition = conditionOverride || weather?.condition || 'clear'
  // nightOverride: null = auto (from API), true = force night, false = force day
  const isNight = nightOverride !== null ? nightOverride : (weather?.isNight ?? false)

  const skyGradient = getSkyGradient(condition, isNight)

  // Show placeholder until mounted to prevent hydration mismatch
  if (!mounted) {
    return (
      <div
        ref={containerRef}
        className={cn(
          'absolute inset-0 overflow-hidden bg-gradient-to-b from-sky-300 via-sky-400 to-blue-500',
          className
        )}
      />
    )
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        'absolute inset-0 overflow-hidden transition-colors duration-1000',
        `bg-gradient-to-b ${skyGradient}`,
        className
      )}
    >
      {/* Stars (night only) */}
      {isNight && <Stars stars={stars} />}

      {/* Sun or Moon */}
      <Sun isVisible={!isNight && condition === 'clear'} compact={compact} />
      <Moon isVisible={isNight} compact={compact} />

      {/* Clouds */}
      {(condition === 'clouds' || condition === 'rain' || condition === 'thunderstorm') && (
        <CloudsLayer clouds={clouds} scrollY={scrollY} compact={compact} />
      )}

      {/* Light clouds for clear day */}
      {condition === 'clear' && !isNight && (
        <CloudsLayer clouds={clouds.slice(0, 3)} scrollY={scrollY} compact={compact} />
      )}

      {/* Rain */}
      {(condition === 'rain' || condition === 'thunderstorm') && (
        <Rain
          drops={rainDrops}
          intensity={condition === 'thunderstorm' ? 1 : 0.6}
          compact={compact}
        />
      )}

      {/* Snow */}
      {condition === 'snow' && <Snow flakes={snowflakes} compact={compact} />}

      {/* Lightning */}
      {condition === 'thunderstorm' && <Lightning active={true} />}

      {/* Mist */}
      {condition === 'mist' && <Mist />}

      {/* Weather info badge with controls */}
      {!loading && weather && (
        <div className={cn(
          "absolute flex items-center gap-2",
          compact
            ? "bottom-1 left-1 right-1 justify-center"
            : "bottom-4 left-4 right-4 justify-between"
        )}>
          <div className={cn(
            "rounded-full bg-black/20 text-white/70 backdrop-blur-sm",
            compact ? "px-2 py-0.5 text-[10px]" : "px-3 py-1 text-xs"
          )}>
            {compact
              ? `${weather.city} · ${displayTemp}`
              : `${weather.city} · ${displayTemp} · ${conditionOverride || weather.description}`
            }
          </div>
          {showControls && !externalControls && (
            <div className="flex gap-1">
              <button
                onClick={() => setUseFahrenheit(!useFahrenheit)}
                className="rounded-full bg-black/20 px-2 py-1 text-xs text-white/70 backdrop-blur-sm transition-colors hover:bg-black/40"
                title="Toggle temperature unit"
              >
                {useFahrenheit ? '°F' : '°C'}
              </button>
              <button
                onClick={cycleWeather}
                className="rounded-full bg-black/20 px-2 py-1 text-xs text-white/70 backdrop-blur-sm transition-colors hover:bg-black/40"
                title="Cycle weather"
              >
                {condition}
              </button>
              <button
                onClick={cycleNight}
                className="rounded-full bg-black/20 px-2 py-1 text-xs text-white/70 backdrop-blur-sm transition-colors hover:bg-black/40"
                title="Cycle day/night"
              >
                {getNightLabel()}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
