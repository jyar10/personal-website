import { type HTMLAttributes } from 'react'

import { cn } from '@/lib/utils/cn'

type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4'

interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingLevel
}

const headingStyles: Record<HeadingLevel, string> = {
  h1: 'text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl',
  h2: 'text-3xl font-bold tracking-tight sm:text-4xl',
  h3: 'text-2xl font-semibold tracking-tight',
  h4: 'text-xl font-semibold tracking-tight',
}

export function Heading({
  as: Tag = 'h1',
  className,
  ...props
}: HeadingProps) {
  return <Tag className={cn(headingStyles[Tag], className)} {...props} />
}

interface TextProps extends HTMLAttributes<HTMLParagraphElement> {
  variant?: 'body' | 'lead' | 'small' | 'muted'
}

const textStyles = {
  body: 'text-base leading-7',
  lead: 'text-xl leading-8 text-muted-foreground',
  small: 'text-sm leading-6',
  muted: 'text-sm text-muted-foreground',
}

export function Text({ variant = 'body', className, ...props }: TextProps) {
  return <p className={cn(textStyles[variant], className)} {...props} />
}
