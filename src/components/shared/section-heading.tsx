import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  className?: string
  as?: 'h1' | 'h2'
}

export function SectionHeading({ eyebrow, title, description, align = 'center', tone = 'dark', className, as: Heading = 'h2' }: SectionHeadingProps) {
  return (
    <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Heading className={cn('mt-3 text-3xl font-extrabold sm:text-4xl', tone === 'dark' ? 'text-navy' : 'text-white')}>{title}</Heading>
      {description && (
        <p className={cn('mt-4 text-base sm:text-lg', tone === 'dark' ? 'text-muted-foreground' : 'text-white/75')}>{description}</p>
      )}
    </div>
  )
}
