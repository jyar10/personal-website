'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

import { siteConfig } from '@/config/site'
import {
  Container,
  Button,
  ParticleBackground,
  TextRevealWords,
  TextBlurReveal,
} from '@/components/ui-primitives'
import { SocialLinks } from '@/components/common'

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden py-20 sm:py-32">
      {/* Particle Background */}
      <div className="absolute inset-0 -z-10">
        <ParticleBackground
          particleCount={60}
          particleColor="rgba(128, 128, 128, 0.5)"
          lineColor="rgba(128, 128, 128, 0.3)"
          maxDistance={120}
          speed={0.3}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/50 to-background" />
      </div>

      <Container className="relative flex min-h-[70vh] flex-col justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <span className="mb-4 inline-block font-mono text-sm text-muted-foreground">
            <TextBlurReveal delay={0.2}>Hi, my name is</TextBlurReveal>
          </span>
        </motion.div>

        <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-7xl">
          <TextRevealWords delay={0.4} staggerDelay={0.08}>
            {siteConfig.name}
          </TextRevealWords>
        </h1>

        <h2 className="mb-6 text-3xl font-bold tracking-tight text-muted-foreground sm:text-4xl lg:text-5xl">
          <TextRevealWords delay={0.7} staggerDelay={0.06}>
            {siteConfig.title}
          </TextRevealWords>
        </h2>

        <motion.p
          className="mb-8 max-w-xl text-lg leading-8 text-muted-foreground sm:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          {siteConfig.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.2 }}
          className="flex flex-wrap gap-4"
        >
          <Button asChild size="lg">
            <Link href="/projects">
              View Projects
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="/contact">Contact Me</Link>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.4 }}
        >
          <SocialLinks className="mt-12" iconSize={24} />
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.6 }}
        >
          <motion.div
            className="flex flex-col items-center gap-2 text-muted-foreground"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="text-xs font-medium">Scroll</span>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </svg>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
