import { StarRating } from '@/components/shared/star-rating'
import type { Review } from '@/data/reviews'
import { cn } from '@/lib/utils'

export function ReviewCard({ review, className }: { review: Review; className?: string }) {
  return (
    <figure className={cn('flex h-full flex-col rounded-2xl border bg-white p-6 shadow-sm', className)}>
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-navy font-bold text-gold">
          {review.author.charAt(0)}
        </span>
        <figcaption className="min-w-0">
          <p className="truncate font-bold text-navy">{review.author}</p>
          <p className="text-sm text-muted-foreground">
            {review.city} · {review.date}
          </p>
        </figcaption>
      </div>
      <StarRating rating={review.rating} className="mt-4" />
      <blockquote className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-foreground/85">“{review.text}”</blockquote>
      <p className="mt-4 text-xs font-semibold text-muted-foreground">Posted on Google</p>
    </figure>
  )
}
