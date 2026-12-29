import { createFileRoute, notFound } from '@tanstack/react-router'
import { Clock, MapPin, Truck } from 'lucide-react'
import { ReviewsSection } from '@/components/home/reviews-section'
import { FaqList } from '@/components/shared/faq-list'
import { FinalCta } from '@/components/shared/final-cta'
import { GuaranteeGrid } from '@/components/shared/guarantees'
import { LeadForm } from '@/components/shared/lead-form'
import { PageHero } from '@/components/shared/page-hero'
import { SectionHeading } from '@/components/shared/section-heading'
import { ServicesGrid } from '@/components/shared/services-grid'
import { site } from '@/config/site'
import { areaLabel, getArea } from '@/data/areas'
import { reviewsFor } from '@/data/reviews'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/service-areas/$slug')({
  loader: ({ params }) => {
    const area = getArea(params.slug)
    if (!area) throw notFound()
    return { area }
  },
  head: ({ loaderData }) =>
    loaderData
      ? seo({
          title: `HVAC Repair in ${areaLabel(loaderData.area)} — Same-Day AC & Furnace Service`,
          description: `Same-day AC and furnace repair in ${areaLabel(loaderData.area)}. 24/7 emergency service, upfront pricing, ${site.rating}★ rated. Call ${site.phone.display}.`,
        })
      : {},
  component: AreaPage,
})

function AreaPage() {
  const { area } = Route.useLoaderData()
  const label = areaLabel(area)

  const faqs = [
    { q: `How fast can you get to ${area.city}?`, a: `Typical arrival in ${area.city} is ${area.eta} for same-day calls, depending on demand. We give you a real window on the phone.` },
    { q: `Do you charge extra to come to ${area.city}?`, a: `No. ${area.city} is inside our regular service area, so there’s no trip charge beyond the standard diagnostic.` },
    { q: 'Do you offer emergency service on weekends and holidays?', a: `Yes. ${site.hours.emergency}.` },
  ]

  return (
    <>
      <PageHero
        parent={{ to: '/service-areas', label: 'Service Areas' }}
        current={label}
        eyebrow={`Serving ${label}`}
        title={`HVAC Repair in ${label}`}
        description={`${area.blurb} Same-day AC and furnace repair, new systems and 24/7 emergency service.`}
        aside={<LeadForm source={`area-${area.slug}`} title={`Get help in ${area.city}`} />}
      >
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-white/80">
          <li className="flex items-center gap-1.5"><Clock className="size-4 text-gold" aria-hidden="true" /> Typical arrival {area.eta}</li>
          <li className="flex items-center gap-1.5"><Truck className="size-4 text-gold" aria-hidden="true" /> No trip charge</li>
          <li className="flex items-center gap-1.5"><MapPin className="size-4 text-gold" aria-hidden="true" /> ZIPs {area.zips.join(', ')}</li>
        </ul>
      </PageHero>

      <section className="section-padding bg-cream">
        <div className="section-container">
          <SectionHeading eyebrow={`Services in ${area.city}`} title={`Everything your ${area.city} home needs`} />
          <ServicesGrid className="mt-10" />
        </div>
      </section>

      <section className="navy-surface section-padding">
        <div className="section-container">
          <SectionHeading tone="light" eyebrow="Our promise" title={`Why ${area.city} homeowners choose ${site.name}`} />
          <div className="mt-12">
            <GuaranteeGrid />
          </div>
        </div>
      </section>

      <ReviewsSection title={`Reviews from ${area.city} and nearby`} reviews={reviewsFor({ city: area.city, limit: 3 })} />

      <section className="section-padding bg-cream">
        <div className="section-container max-w-3xl">
          <SectionHeading eyebrow="FAQ" title={`HVAC service in ${area.city}: common questions`} />
          <div className="mt-10">
            <FaqList faqs={faqs} />
          </div>
        </div>
      </section>

      <FinalCta title={<>No heat or AC in {area.city}? <span className="text-gold">We can be there today.</span></>} />
    </>
  )
}
