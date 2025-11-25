'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'

import { Container, Heading, Text, Button } from '@/components/ui-primitives'

export function ContactCTA() {
  return (
    <section className="py-20 sm:py-24">
      <Container size="md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl bg-muted p-8 text-center sm:p-12"
        >
          <Heading as="h2" className="mb-4">
            Let&apos;s Work Together
          </Heading>
          <Text variant="lead" className="mx-auto mb-8 max-w-md">
            Have a project in mind or just want to chat? I&apos;d love to hear
            from you.
          </Text>
          <Button size="lg" asChild>
            <Link href="/contact">
              <Mail className="mr-2 h-4 w-4" />
              Get in Touch
            </Link>
          </Button>
        </motion.div>
      </Container>
    </section>
  )
}
