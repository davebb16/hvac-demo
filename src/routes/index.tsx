import { createFileRoute } from '@tanstack/react-router'
import { HomeHero } from '@/components/home/home-hero'
import { ReviewsSection } from '@/components/home/reviews-section'
import { ServicesSection } from '@/components/home/services-section'
import { TrustBar } from '@/components/home/trust-bar'
import { WhyChooseUs } from '@/components/home/why-choose-us'
import { AreasSection } from '@/components/shared/areas-section'
import { FinalCta } from '@/components/shared/final-cta'
import { FinancingClub } from '@/components/shared/financing-club'
import { reviewsFor } from '@/data/reviews'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/')({
  head: () =>
    seo({
      title: 'Aether Comfort | Same-Day HVAC Repair in Kansas City — 24/7',
      description:
        'Same-day AC and furnace repair in Kansas City, Olathe and Overland Park. 24/7 emergency service, upfront pricing, 4.9★ from 800+ reviews. Call now.',
    }),
  component: HomePage,
})

function HomePage() {
  return (
    <>
      <HomeHero />
      <TrustBar />
      <ServicesSection />
      <WhyChooseUs />
      <ReviewsSection reviews={reviewsFor({ limit: 3 })} />
      <FinancingClub />
      <AreasSection />
      <FinalCta />
    </>
  )
}
