import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { services } from '@/data/services'
import { cn } from '@/lib/utils'

export function ServicesGrid({ exclude, className }: { exclude?: string; className?: string }) {
  const list = exclude ? services.filter((s) => s.slug !== exclude) : services
  return (
    <ul className={cn('grid gap-5 sm:grid-cols-2 lg:grid-cols-3', className)}>
      {list.map(({ slug, name, benefit, icon: Icon }) => (
        <li key={slug}>
          <Link
            to="/services/$slug"
            params={{ slug }}
            className="group flex h-full flex-col rounded-2xl border bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-xl hover:shadow-navy/5 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
          >
            <span className="grid size-12 place-items-center rounded-xl bg-navy text-gold transition-colors group-hover:bg-gold group-hover:text-navy">
              <Icon className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-xl font-extrabold text-navy">{name}</h3>
            <p className="mt-2 flex-1 text-muted-foreground">{benefit}</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-navy">
              Learn more
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
