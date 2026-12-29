import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StarRatingProps {
  rating: number
  className?: string
  starClassName?: string
}

export function StarRating({ rating, className, starClassName }: StarRatingProps) {
  return (
    <span className={cn('inline-flex items-center gap-0.5', className)} role="img" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={cn('size-4', i < Math.round(rating) ? 'fill-gold text-gold' : 'fill-transparent text-gold/40', starClassName)}
        />
      ))}
    </span>
  )
}
