import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { RatingSummary } from '@/components/shared/rating-summary'
import { ReviewCard } from '@/components/shared/review-card'
import type { Review } from '@/data/reviews'

interface ReviewsSectionProps {
  reviews: Review[]
  title?: string
  className?: string
}

export function ReviewsSection({ reviews, title = 'Your neighbors, in their own words', className }: ReviewsSectionProps) {
  return (
    <section className={className ?? 'section-padding bg-white'}>
      <div className="section-container">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Reviews</p>
            <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">{title}</h2>
          </div>
          <RatingSummary />
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {reviews.map((r) => (
            <li key={r.id}>
              <ReviewCard review={r} />
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <Button asChild variant="outline" size="lg" className="font-bold">
            <Link to="/reviews">
              Read all reviews <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
