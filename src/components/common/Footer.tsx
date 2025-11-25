'use client'

import { useState } from 'react'

import { siteConfig } from '@/config/site'
import { Container, WeatherBackground, ParticleBackground, WEATHER_CONDITIONS } from '@/components/ui-primitives'
import { type WeatherCondition } from '@/lib/hooks'

import { SocialLinks } from './SocialLinks'

// Night override: null = auto (from API), true = force night, false = force day
type NightOverride = boolean | null

export function Footer() {
  const currentYear = new Date().getFullYear()
  const [useFahrenheit, setUseFahrenheit] = useState(true)
  const [conditionOverride, setConditionOverride] = useState<WeatherCondition | null>(null)
  const [nightOverride, setNightOverride] = useState<NightOverride>(null)

  // Cycle weather: auto -> clear -> clouds -> rain -> snow -> thunderstorm -> mist -> auto
  const cycleWeather = () => {
    if (conditionOverride === null) {
      // Currently auto, go to first condition
      setConditionOverride(WEATHER_CONDITIONS[0])
    } else {
      const currentIndex = WEATHER_CONDITIONS.indexOf(conditionOverride)
      if (currentIndex === WEATHER_CONDITIONS.length - 1) {
        // Last condition, go back to auto
        setConditionOverride(null)
      } else {
        // Go to next condition
        setConditionOverride(WEATHER_CONDITIONS[currentIndex + 1])
      }
    }
  }

  // Cycle day/night: auto -> day -> night -> auto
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

  return (
    <footer className="border-t border-border">
      <Container>
        <div className="flex flex-col items-center justify-between gap-6 py-4 sm:flex-row sm:items-end">
          {/* Left side - Copyright and social */}
          <div className="flex flex-col items-center gap-4 sm:items-start">
            <SocialLinks iconSize={18} />
            <p className="text-sm text-muted-foreground">
              &copy; {currentYear} {siteConfig.name}. All rights reserved.
            </p>
          </div>

          {/* Right side - Weather widget with external controls */}
          <div className="flex items-center gap-2">
            {/* External control buttons */}
            <div className="flex flex-col gap-1">
              <button
                onClick={() => setUseFahrenheit(!useFahrenheit)}
                className="w-24 rounded-md border border-border bg-muted/50 px-2 py-1 text-[10px] text-muted-foreground transition-colors hover:bg-muted"
                title="Toggle temperature unit"
              >
                {useFahrenheit ? '°F' : '°C'}
              </button>
              <button
                onClick={cycleWeather}
                className="w-24 rounded-md border border-border bg-muted/50 px-2 py-1 text-[10px] text-muted-foreground transition-colors hover:bg-muted"
                title="Cycle weather"
              >
                {conditionOverride ?? 'auto'}
              </button>
              <button
                onClick={cycleNight}
                className="w-24 rounded-md border border-border bg-muted/50 px-2 py-1 text-[10px] text-muted-foreground transition-colors hover:bg-muted"
                title="Cycle day/night"
              >
                {getNightLabel()}
              </button>
            </div>

            {/* Compact weather card */}
            <div className="relative h-[60px] w-[100px] overflow-hidden rounded-lg sm:h-[70px] sm:w-[120px]">
              <WeatherBackground
                compact
                useRealWeather
                externalControls={{
                  useFahrenheit,
                  setUseFahrenheit,
                  conditionOverride,
                  setConditionOverride,
                  nightOverride,
                  setNightOverride,
                }}
              />
              <ParticleBackground
                particleCount={8}
                particleColor="rgba(255, 255, 255, 0.4)"
                lineColor="rgba(255, 255, 255, 0.15)"
                maxDistance={40}
                speed={0.1}
              />
              {/* Subtle vignette effect */}
              <div className="pointer-events-none absolute inset-0 rounded-lg shadow-[inset_0_0_15px_rgba(0,0,0,0.2)]" />
            </div>
          </div>
        </div>
      </Container>
    </footer>
  )
}
