import { createFileRoute } from '@tanstack/react-router'
import { AreasSection } from '@/components/shared/areas-section'
import { FinalCta } from '@/components/shared/final-cta'
import { PageHero } from '@/components/shared/page-hero'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/service-areas/')({
  head: () =>
    seo({
      title: 'HVAC Service Areas — Kansas City Metro, Olathe & Johnson County',
      description: 'Same-day heating and cooling service in Olathe, Overland Park, Lenexa, Shawnee, Leawood, Kansas City, Lee’s Summit and more.',
    }),
  component: () => (
    <>
      <PageHero
        current="Service Areas"
        eyebrow="Local to Kansas City"
        title="Same-day HVAC service across the metro"
        description="Our trucks are stationed across Johnson County, Wyandotte County and Jackson County, so help is never far away."
      />
      <AreasSection />
      <FinalCta />
    </>
  ),
})
