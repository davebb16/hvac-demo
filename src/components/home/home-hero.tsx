import { Check, Star } from 'lucide-react'
import { BookButton, CallButton } from '@/components/shared/cta-buttons'
import { HeroBackdrop } from '@/components/shared/hero-backdrop'
import { LeadForm } from '@/components/shared/lead-form'
import { site } from '@/config/site'
import heroPhoto from '@/assets/images/hero-tech-van.webp'
import heroPhotoSm from '@/assets/images/hero-tech-van-sm.webp'

const proofPoints = ['Family-owned', 'Licensed & Insured', 'Same-day appointments']

export function HomeHero() {
  return (
    <section className="navy-surface">
      <HeroBackdrop src={heroPhoto} srcSm={heroPhotoSm} />
      <div className="section-container grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:py-24">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-bold tracking-wide text-white/85 sm:text-sm">
            <span className="size-2 animate-pulse rounded-full bg-call" aria-hidden="true" />
            Technicians available now in KC & Johnson County
          </p>

          <h1 className="mt-6 text-4xl leading-[1.05] font-extrabold sm:text-5xl lg:text-6xl">
            Same-Day HVAC Repair in Kansas City
            <span className="sr-only"> — </span>
            <span className="mt-2 block text-gold">24/7 Emergency Service</span>
          </h1>

          <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm font-semibold text-white/85 sm:text-base">
            <li className="flex items-center gap-1.5">
              <Star className="size-4 fill-gold text-gold" aria-hidden="true" />
              {site.rating} from {site.reviewCount}+ reviews
            </li>
            {proofPoints.map((p) => (
              <li key={p} className="flex items-center gap-1.5">
                <Check className="size-4 text-gold" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CallButton showNumber className="sm:min-w-64" />
            <BookButton label="Book Service" variant="outline-light" />
          </div>
          <p className="mt-4 text-sm text-white/60">
            A real person answers, day or night. Upfront pricing before any work begins.
          </p>
        </div>

        <LeadForm source="home-hero" className="lg:ml-auto lg:max-w-md" />
      </div>
    </section>
  )
}
