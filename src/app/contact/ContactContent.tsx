'use client'

import { useState, useRef, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import Lottie, { type LottieRefCurrentProps } from 'lottie-react'
import { Mail, MapPin } from 'lucide-react'

import { siteConfig } from '@/config/site'
import {
  Container,
  Heading,
  Text,
  Button,
  Card,
  CardHeader,
  CardContent,
} from '@/components/ui-primitives'
import { SocialLinks } from '@/components/common'
import successAnimation from '@/../public/animations/success-check.json'
import errorAnimation from '@/../public/animations/error-x.json'

type SubmitState = 'idle' | 'submitting' | 'success' | 'submitted' | 'error'

export function ContactContent() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitState, setSubmitState] = useState<SubmitState>('idle')
  const lottieRef = useRef<LottieRefCurrentProps>(null)

  // Derived states for backward compatibility
  const isSubmitting = submitState === 'submitting'
  const isSubmitted = submitState === 'submitted'

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitState('submitting')

    try {
      // Submit form to internal API route
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          message: formState.message,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to submit form')
      }

      // Show success animation
      setSubmitState('success')
      setFormState({ name: '', email: '', message: '' })

      // After animation completes, transition to submitted state
      setTimeout(() => {
        setSubmitState('submitted')
      }, 1500)
    } catch (error) {
      console.error('Form submission error:', error)
      // Show error state
      setSubmitState('error')
    }
  }

  const handleSendAnother = () => {
    setSubmitState('idle')
  }

  const handleTryAgain = () => {
    setSubmitState('idle')
  }

  return (
    <Container className="py-16 sm:py-24">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <Heading as="h1" className="mb-4">
          Get in Touch
        </Heading>
        <Text variant="lead" className="max-w-2xl">
          Have a project in mind or just want to say hello? I&apos;d love to
          hear from you.
        </Text>
      </motion.div>

      <div className="grid gap-12 lg:grid-cols-2">
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <Heading as="h2">Send a Message</Heading>
            </CardHeader>
            <CardContent>
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8 text-center"
                >
                  <div className="mx-auto mb-4 h-16 w-16">
                    <Lottie
                      animationData={successAnimation}
                      loop={false}
                      autoplay={true}
                    />
                  </div>
                  <Heading as="h3" className="mb-2">
                    Message Sent!
                  </Heading>
                  <Text variant="muted">
                    Thanks for reaching out. I&apos;ll get back to you soon.
                  </Text>
                  <Button
                    variant="ghost"
                    className="mt-4"
                    onClick={handleSendAnother}
                  >
                    Send Another Message
                  </Button>
                </motion.div>
              ) : submitState === 'error' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8 text-center"
                >
                  <div className="mx-auto mb-4 h-16 w-16">
                    <Lottie
                      animationData={errorAnimation}
                      loop={false}
                      autoplay={true}
                    />
                  </div>
                  <Heading as="h3" className="mb-2">
                    Something Went Wrong
                  </Heading>
                  <Text variant="muted">
                    There was an error sending your message. Please try again.
                  </Text>
                  <Button
                    variant="ghost"
                    className="mt-4"
                    onClick={handleTryAgain}
                  >
                    Try Again
                  </Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-medium"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, name: e.target.value }))
                      }
                      className="w-full rounded-md border border-input bg-background px-4 py-2 text-sm transition-colors focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-medium"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, email: e.target.value }))
                      }
                      className="w-full rounded-md border border-input bg-background px-4 py-2 text-sm transition-colors focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-medium"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }))
                      }
                      className="w-full resize-none rounded-md border border-input bg-background px-4 py-2 text-sm transition-colors focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
                      placeholder="Your message..."
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={isSubmitting || submitState === 'success'}
                  >
                    {isSubmitting ? (
                      'Sending...'
                    ) : submitState === 'success' ? (
                      <span className="inline-flex items-center gap-2">
                        Sent!
                        <Lottie
                          lottieRef={lottieRef}
                          animationData={successAnimation}
                          loop={false}
                          autoplay={true}
                          className="h-6 w-6"
                        />
                      </span>
                    ) : (
                      'Send Message'
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-8"
        >
          <div>
            <Heading as="h2" className="mb-4">
              Other Ways to Connect
            </Heading>
            <Text variant="muted">
              Feel free to reach out through any of the channels below.
            </Text>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <Text className="font-medium">Email</Text>
                <a
                  href={siteConfig.links.email}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {siteConfig.author.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <Text className="font-medium">Location</Text>
                <Text variant="small" className="text-muted-foreground">
                  Atlanta, GA
                </Text>
              </div>
            </div>
          </div>

          <div>
            <Text className="mb-4 font-medium">Follow Me</Text>
            <SocialLinks iconSize={24} />
          </div>
        </motion.div>
      </div>
    </Container>
  )
}
