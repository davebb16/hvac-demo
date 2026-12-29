import { StarRating } from '@/components/shared/star-rating'
import { site } from '@/config/site'
import { cn } from '@/lib/utils'

export function RatingSummary({ className, tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  return (
    <div className={cn('flex items-center gap-4', className)}>
      <span className={cn('text-5xl font-extrabold tabular-nums', tone === 'dark' ? 'text-navy' : 'text-white')}>{site.rating}</span>
      <div>
        <StarRating rating={site.rating} starClassName="size-5" />
        <p className={cn('mt-1 text-sm font-medium', tone === 'dark' ? 'text-muted-foreground' : 'text-white/75')}>
          Based on {site.reviewCount}+ Google reviews
        </p>
      </div>
    </div>
  )
}
