import { Link } from '@tanstack/react-router'
import { CalendarCheck, Phone } from 'lucide-react'
import { Button, type ButtonProps } from '@/components/ui/button'
import { site } from '@/config/site'
import { cn } from '@/lib/utils'

interface CtaProps {
  size?: ButtonProps['size']
  className?: string
  label?: string
}

/** Primary conversion action: a tel: link styled as the green call button. */
export function CallButton({ size = 'xl', className, label = 'Call Now', showNumber = false }: CtaProps & { showNumber?: boolean }) {
  return (
    <Button asChild variant="call" size={size} className={className}>
      <a href={site.phone.href} aria-label={`${label}: ${site.phone.display}`}>
        <Phone aria-hidden="true" />
        <span>{label}</span>
        {showNumber && <span className="font-semibold opacity-90 tabular-nums">{site.phone.display}</span>}
      </a>
    </Button>
  )
}

export function BookButton({
  size = 'xl',
  className,
  label = 'Book Online',
  variant = 'gold',
}: CtaProps & { variant?: ButtonProps['variant'] }) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <Link to="/contact">
        <CalendarCheck aria-hidden="true" />
        {label}
      </Link>
    </Button>
  )
}

/** Plain-text phone link (for headers, footers, inline copy). */
export function PhoneLink({ className }: { className?: string }) {
  return (
    <a href={site.phone.href} className={cn('font-bold whitespace-nowrap tabular-nums hover:underline', className)}>
      {site.phone.display}
    </a>
  )
}
