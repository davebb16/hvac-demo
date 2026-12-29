import type { ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import { ChevronRight } from 'lucide-react'
import { BookButton, CallButton } from '@/components/shared/cta-buttons'
import { HeroBackdrop } from '@/components/shared/hero-backdrop'
import { cn } from '@/lib/utils'

interface PageHeroProps {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  /** Parent page for breadcrumbs (Home is always first) */
  parent?: { to: '/services' | '/service-areas'; label: string }
  current: string
  /** Right column, usually a LeadForm */
  aside?: ReactNode
  /** Hide the call/book buttons (e.g. when the page is itself the booking page) */
  hideCtas?: boolean
  children?: ReactNode
}

export function PageHero({ eyebrow, title, description, parent, current, aside, hideCtas, children }: PageHeroProps) {
  return (
    <section className="navy-surface">
      <HeroBackdrop />
      <div className={cn('section-container grid items-center gap-10 py-10 sm:py-14 lg:py-20', aside && 'lg:grid-cols-[1.15fr_0.85fr] lg:gap-14')}>
        <div>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/60">
              <li>
                <Link to="/" className="hover:text-white">Home</Link>
              </li>
              {parent && (
                <>
                  <ChevronRight className="size-3.5" aria-hidden="true" />
                  <li>
                    <Link to={parent.to} className="hover:text-white">{parent.label}</Link>
                  </li>
                </>
              )}
              <ChevronRight className="size-3.5" aria-hidden="true" />
              <li aria-current="page" className="font-semibold text-white/85">{current}</li>
            </ol>
          </nav>
          {eyebrow && <p className="eyebrow mt-6">{eyebrow}</p>}
          <h1 className="mt-3 text-4xl leading-[1.08] font-extrabold sm:text-5xl">{title}</h1>
          {description && <p className="mt-5 max-w-2xl text-lg text-white/75">{description}</p>}
          {children}
          {!hideCtas && (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CallButton showNumber />
              <BookButton label="Book Service" variant="outline-light" />
            </div>
          )}
        </div>
        {aside && <div className="lg:ml-auto lg:w-full lg:max-w-md">{aside}</div>}
      </div>
    </section>
  )
}
