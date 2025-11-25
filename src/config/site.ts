export const siteConfig = {
  name: 'Jordan Yarros',
  title: 'Full Stack Developer',
  description:
    'Full Stack Developer specializing in React, TypeScript, and modern web technologies. Building beautiful, performant, and accessible web experiences.',
  url: 'https://johndoe.dev',
  ogImage: '/og-image.png',
  author: {
    name: 'Jordan Yarros',
    email: 'jordan.yarros@gmail.com',
    twitter: '@johndoe',
  },
  links: {
    github: 'https://github.com/jyar10',
    linkedin: 'https://www.linkedin.com/in/jordan-yarros/',
    // twitter: 'https://twitter.com/johndoe',
    email: 'mailto:jordan.yarros@gmail.com',
  },
  navigation: [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Projects', href: '/projects' },
    { name: 'Contact', href: '/contact' },
  ],
  keywords: [
    'Full Stack Developer',
    'React Developer',
    'TypeScript',
    'Next.js',
    'Web Development',
    'Frontend Engineer',
    'Angular Developer'
  ],
}

export type SiteConfig = typeof siteConfig
export type NavItem = (typeof siteConfig.navigation)[number]
