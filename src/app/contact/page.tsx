import type { Metadata } from 'next'

import { ContactContent } from './ContactContent'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with me. I would love to hear from you.',
}

export default function ContactPage() {
  return <ContactContent />
}
