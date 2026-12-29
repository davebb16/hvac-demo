import { createFileRoute } from '@tanstack/react-router'
import { FinalCta } from '@/components/shared/final-cta'
import { FinancingClub } from '@/components/shared/financing-club'
import { PageHero } from '@/components/shared/page-hero'
import { ServicesGrid } from '@/components/shared/services-grid'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/services/')({
  head: () =>
    seo({
      title: 'HVAC Services in Kansas City — Repair, Installation & Maintenance',
      description: 'AC repair, furnace repair, new installs, heat pumps, tune-ups and indoor air quality across the Kansas City metro. Same-day service, upfront pricing.',
    }),
  component: ServicesPage,
})

function ServicesPage() {
  return (
    <>
      <PageHero
        current="Services"
        eyebrow="Heating • Cooling • Air quality"
        title="HVAC services for Kansas City homes"
        description="From a midnight no-heat call to a brand-new high-efficiency system, one local team handles it — with the price in writing before we start."
      />
      <section className="section-padding bg-cream">
        <div className="section-container">
          <ServicesGrid />
        </div>
      </section>
      <FinancingClub />
      <FinalCta />
    </>
  )
}
