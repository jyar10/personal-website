import { Github, Linkedin, Twitter, Mail } from 'lucide-react'

import { siteConfig } from '@/config/site'
import { cn } from '@/lib/utils/cn'

interface SocialLinksProps {
  className?: string
  iconSize?: number
}

const socialIcons = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  email: Mail,
}

export function SocialLinks({ className, iconSize = 20 }: SocialLinksProps) {
  return (
    <div className={cn('flex items-center gap-4', className)}>
      {Object.entries(siteConfig.links).map(([key, href]) => {
        const Icon = socialIcons[key as keyof typeof socialIcons]
        if (!Icon) return null

        return (
          <a
            key={key}
            href={href}
            target={key === 'email' ? undefined : '_blank'}
            rel={key === 'email' ? undefined : 'noopener noreferrer'}
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label={key}
          >
            <Icon size={iconSize} />
          </a>
        )
      })}
    </div>
  )
}
