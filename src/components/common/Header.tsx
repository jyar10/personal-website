'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { Menu, X } from 'lucide-react'

import { siteConfig } from '@/config/site'
import { cn } from '@/lib/utils/cn'
import { Container } from '@/components/ui-primitives'

import { ThemeToggle } from './ThemeToggle'

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-sm">
      <Container>
        <nav className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="text-lg font-semibold tracking-tight transition-colors hover:text-foreground/80"
          >
            {siteConfig.name}
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-6 md:flex">
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-foreground',
                  pathname === item.href
                    ? 'text-foreground'
                    : 'text-muted-foreground',
                )}
              >
                {item.name}
              </Link>
            ))}
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="border-t border-border py-4 md:hidden">
            <div className="flex flex-col gap-3">
              {siteConfig.navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'text-sm font-medium transition-colors hover:text-foreground',
                    pathname === item.href
                      ? 'text-foreground'
                      : 'text-muted-foreground',
                  )}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </Container>

      {/* Scroll Progress Bar - integrated into header bottom */}
      <div className="relative h-[3px] w-full bg-border/50">
        <motion.div
          className="absolute inset-0 origin-left bg-[linear-gradient(to_right,#22c55e_0%,#22c55e_15%,#0ea5e9_30%,#0ea5e9_45%,#a855f7_60%,#a855f7_75%,#ef4444_100%)]"
          style={{ scaleX, width: '100%' }}
        />
        {/* Glow effect */}
        <motion.div
          className="pointer-events-none absolute -top-[2px] left-0 h-[7px] w-full origin-left bg-[linear-gradient(to_right,#22c55e_0%,#22c55e_15%,#0ea5e9_30%,#0ea5e9_45%,#a855f7_60%,#a855f7_75%,#ef4444_100%)] opacity-70 blur-sm"
          style={{ scaleX }}
        />
      </div>
    </header>
  )
}
