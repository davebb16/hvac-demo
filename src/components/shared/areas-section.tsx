import { Link } from '@tanstack/react-router'
import { MapPin } from 'lucide-react'
import { SectionHeading } from '@/components/shared/section-heading'
import { PhoneLink } from '@/components/shared/cta-buttons'
import { serviceAreas } from '@/data/areas'

export function AreasSection({ headingLevel = 'h2' }: { headingLevel?: 'h1' | 'h2' }) {
  return (
    <section className="section-padding bg-white">
      <div className="section-container">
        <SectionHeading
          as={headingLevel}
          eyebrow="Service areas"
          title="Serving the whole Kansas City metro"
          description="Dispatched from our Olathe shop, with technicians stationed on both sides of State Line."
        />
        <ul className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {serviceAreas.map((a) => (
            <li key={a.slug}>
              <Link
                to="/service-areas/$slug"
                params={{ slug: a.slug }}
                className="flex items-center gap-2 rounded-xl border bg-white px-4 py-3.5 font-semibold text-navy transition-colors hover:border-gold hover:bg-cream"
              >
                <MapPin className="size-4 shrink-0 text-gold" aria-hidden="true" />
                <span className="truncate">
                  {a.city}, {a.state}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center text-muted-foreground">
          Don’t see your town? If you’re in the metro, we probably cover it. Call <PhoneLink className="text-navy" />.
        </p>
      </div>
    </section>
  )
}
