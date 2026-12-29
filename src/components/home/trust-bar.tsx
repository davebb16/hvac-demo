import { Award, BadgeCheck, CalendarClock, ShieldCheck, Star } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { site, yearsInBusiness } from '@/config/site'

interface TrustItem {
  icon: LucideIcon
  title: string
  detail: string
}

const items: TrustItem[] = [
  { icon: Star, title: `${site.rating} / 5 Rating`, detail: `${site.reviewCount}+ Google reviews` },
  { icon: CalendarClock, title: `${yearsInBusiness}+ Years`, detail: `Serving KC since ${site.foundedYear}` },
  { icon: Award, title: site.badges[0].short, detail: 'Accredited business' },
  { icon: BadgeCheck, title: site.badges[1].short, detail: 'Certified technicians' },
  { icon: ShieldCheck, title: 'Licensed & Insured', detail: 'Kansas & Missouri' },
]

export function TrustBar() {
  return (
    <section aria-label="Why homeowners trust us" className="border-b bg-white">
      <ul className="section-container grid grid-cols-2 gap-x-4 gap-y-6 py-7 sm:grid-cols-3 lg:grid-cols-5">
        {items.map(({ icon: Icon, title, detail }, i) => (
          <li key={title} className={i === items.length - 1 ? 'col-span-2 flex items-center gap-3 sm:col-span-1' : 'flex items-center gap-3'}>
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy text-gold">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block font-extrabold text-navy">{title}</span>
              <span className="block text-sm text-muted-foreground">{detail}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
