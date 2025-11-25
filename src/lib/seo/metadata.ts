import type { Metadata } from 'next'

import { siteConfig } from '@/config/site'

interface PageMetadataOptions {
  title: string
  description?: string
  image?: string
  noIndex?: boolean
}

export function generatePageMetadata({
  title,
  description = siteConfig.description,
  image = siteConfig.ogImage,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  return {
    title,
    description,
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [{ url: image }],
    },
    twitter: {
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [image],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  }
}

interface ProjectMetadataOptions {
  title: string
  description: string
  slug: string
  image?: string
}

export function generateProjectMetadata({
  title,
  description,
  slug,
  image = siteConfig.ogImage,
}: ProjectMetadataOptions): Metadata {
  const url = `${siteConfig.url}/projects/${slug}`

  return {
    title,
    description,
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url,
      type: 'article',
      images: [{ url: image }],
    },
    twitter: {
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [image],
    },
    alternates: {
      canonical: url,
    },
  }
}
