import { SectionHeading } from '@/components/shared/section-heading'
import { ServicesGrid } from '@/components/shared/services-grid'

export function ServicesSection() {
  return (
    <section className="section-padding bg-cream">
      <div className="section-container">
        <SectionHeading
          eyebrow="What we fix, install & maintain"
          title="Every heating and cooling problem, one call"
          description="Our trucks are stocked for the repairs Kansas City homes need most, so the tech who finds the problem is usually the one who fixes it — today."
        />
        <ServicesGrid className="mt-12" />
      </div>
    </section>
  )
}
