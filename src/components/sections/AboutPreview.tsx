'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

import { Container, Heading, Text, Button } from '@/components/ui-primitives'

export function AboutPreview() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Heading as="h2" className="mb-6">
            About Me
          </Heading>
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <Text className="mb-4">
                I&apos;m a passionate developer who loves building digital
                experiences that are both beautiful and functional. With a focus
                on modern web technologies, I create applications that solve
                real problems.
              </Text>
              <Text className="mb-6">
                When I&apos;m not coding, you can find me exploring new
                technologies, contributing to open source, or sharing knowledge
                with the developer community.
              </Text>
              <Button variant="ghost" asChild>
                <Link href="/about">
                  Learn more about me
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="flex items-center justify-center">
              <div className="h-64 w-64 rounded-2xl bg-muted" />
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
