'use client'

import { motion, useScroll, useSpring } from 'framer-motion'

import { cn } from '@/lib/utils/cn'

interface ScrollProgressProps {
  className?: string
  height?: number
  position?: 'top' | 'bottom'
  variant?: 'default' | 'gradient' | 'glow'
}

export function ScrollProgress({
  className,
  height = 4,
  position = 'top',
  variant = 'gradient',
}: ScrollProgressProps) {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  const variantStyles = {
    default: 'bg-foreground',
    gradient: 'bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500',
    glow: 'bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 shadow-[0_0_20px_rgba(168,85,247,0.5)]',
  }

  return (
    <>
      <motion.div
        className={cn(
          'fixed left-0 right-0 z-50 origin-left',
          position === 'top' ? 'top-0' : 'bottom-0',
          variantStyles[variant],
          className,
        )}
        style={{ scaleX, height }}
      />
      {/* Glow effect layer for extra visibility */}
      {variant === 'glow' && (
        <motion.div
          className={cn(
            'fixed left-0 right-0 z-40 origin-left blur-sm',
            position === 'top' ? 'top-0' : 'bottom-0',
            'bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-60',
          )}
          style={{ scaleX, height: height * 2 }}
        />
      )}
    </>
  )
}

interface ScrollProgressCircleProps {
  className?: string
  size?: number
  strokeWidth?: number
  showPercentage?: boolean
}

export function ScrollProgressCircle({
  className,
  size = 56,
  strokeWidth = 4,
  showPercentage = true,
}: ScrollProgressCircleProps) {
  const { scrollYProgress } = useScroll()
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  const radius = (size - strokeWidth) / 2

  return (
    <motion.div
      className={cn(
        'fixed bottom-8 right-8 z-50 flex items-center justify-center rounded-full bg-background/80 shadow-lg backdrop-blur-sm',
        className,
      )}
      style={{ width: size, height: size }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1 }}
    >
      <svg width={size} height={size} className="absolute -rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-muted opacity-20"
        />
        {/* Progress circle with gradient */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#progressGradient)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          style={{ pathLength }}
        />
        <defs>
          <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="50%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
      </svg>
      {showPercentage && (
        <motion.span
          className="text-xs font-semibold"
          style={{
            opacity: pathLength,
          }}
        >
          <ScrollPercentage scrollYProgress={scrollYProgress} />
        </motion.span>
      )}
    </motion.div>
  )
}

function ScrollPercentage({
  scrollYProgress,
}: {
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress']
}) {
  const percentage = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  })

  return (
    <motion.span>
      {Math.round((percentage.get() || 0) * 100)}%
    </motion.span>
  )
}
