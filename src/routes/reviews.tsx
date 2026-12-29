import { createFileRoute } from '@tanstack/react-router'
import { FinalCta } from '@/components/shared/final-cta'
import { PageHero } from '@/components/shared/page-hero'
import { RatingSummary } from '@/components/shared/rating-summary'
import { ReviewCard } from '@/components/shared/review-card'
import { site } from '@/config/site'
import { reviews } from '@/data/reviews'
import { cn } from '@/lib/utils'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/reviews')({
  head: () =>
    seo({
      title: `Customer Reviews — ${site.rating}★ from ${site.reviewCount}+ Kansas City Homeowners`,
      description: `Read what Kansas City and Johnson County homeowners say about ${site.name}: same-day repairs, honest pricing and clean installs.`,
    }),
  component: ReviewsPage,
})

// TODO: replace with the real distribution from the Google Business Profile
// Width classes are literal strings so Tailwind can detect them.
const distribution = [
  { stars: 5, pct: 93, width: 'w-[93%]' },
  { stars: 4, pct: 5, width: 'w-[5%]' },
  { stars: 3, pct: 1, width: 'w-[1%]' },
  { stars: 2, pct: 0, width: 'w-0' },
  { stars: 1, pct: 1, width: 'w-[1%]' },
]

function ReviewsPage() {
  return (
    <>
      <PageHero
        current="Reviews"
        eyebrow="Reviews"
        title={`${site.reviewCount}+ neighbors can’t all be wrong`}
        description="We don’t script reviews or offer incentives for them. Here’s what Kansas City homeowners say after we leave."
      />

      <section className="section-padding bg-cream">
        <div className="section-container">
          <div className="grid gap-8 rounded-3xl border bg-white p-8 sm:p-10 md:grid-cols-2 md:items-center">
            <RatingSummary />
            <ul className="space-y-2" aria-label="Rating breakdown">
              {distribution.map((d) => (
                <li key={d.stars} className="flex items-center gap-3 text-sm">
                  <span className="w-12 font-semibold text-navy">{d.stars} star</span>
                  <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted">
                    <span className={cn('block h-full rounded-full bg-gold', d.width)} />
                  </span>
                  <span className="w-10 text-right text-muted-foreground tabular-nums">{d.pct}%</span>
                </li>
              ))}
            </ul>
          </div>

          <ul className="mt-10 columns-1 gap-5 md:columns-2 lg:columns-3">
            {reviews.map((r) => (
              <li key={r.id} className="mb-5 break-inside-avoid">
                <ReviewCard review={r} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta title={<>Ready to see why? <span className="text-gold">Book your visit today.</span></>} />
    </>
  )
}
