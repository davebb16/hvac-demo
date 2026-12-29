import { Link } from '@tanstack/react-router'
import { site } from '@/config/site'
import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  /** "light" for dark backgrounds, "dark" for light backgrounds */
  tone?: 'light' | 'dark'
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn('size-9 shrink-0', className)} aria-hidden="true">
      <circle cx="20" cy="20" r="19" className="fill-gold" />
      <g className="stroke-navy" strokeWidth="2.6" strokeLinecap="round" fill="none">
        <path d="M10 14.5c3.3-2.6 6.7-2.6 10 0s6.7 2.6 10 0" />
        <path d="M8 20c4-2.6 8-2.6 12 0s8 2.6 12 0" />
        <path d="M10 25.5c3.3-2.6 6.7-2.6 10 0s6.7 2.6 10 0" />
      </g>
    </svg>
  )
}

export function Logo({ className, tone = 'light' }: LogoProps) {
  return (
    <Link
      to="/"
      aria-label={`${site.name} home`}
      className={cn('inline-flex items-center gap-2.5 rounded-md focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none', className)}
    >
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className={cn('text-lg font-extrabold tracking-tight', tone === 'light' ? 'text-white' : 'text-navy')}>
          {site.name}
        </span>
        <span className="mt-1 text-[0.62rem] font-bold tracking-[0.28em] text-gold uppercase">{site.tagline}</span>
      </span>
    </Link>
  )
}
