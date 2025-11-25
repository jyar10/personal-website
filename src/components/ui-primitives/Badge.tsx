import { type HTMLAttributes, type ReactNode } from 'react'

import { cn } from '@/lib/utils/cn'

type BadgeVariant = 'default' | 'secondary' | 'outline'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  colorClass?: string
  icon?: ReactNode
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-foreground text-background',
  secondary: 'bg-secondary text-secondary-foreground',
  outline: 'border border-border bg-transparent text-foreground',
}

export function Badge({
  className,
  variant = 'secondary',
  colorClass,
  icon,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium border',
        colorClass || variantStyles[variant],
        className,
      )}
      {...props}
    >
      {icon}
      {children}
    </span>
  )
}
