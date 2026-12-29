import { Link } from '@tanstack/react-router'
import { ArrowRight, Check, CreditCard, Crown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { site } from '@/config/site'

/** Two side-by-side offers: financing (big purchase) and Comfort Club (low commitment). */
export function FinancingClub() {
  return (
    <section className="section-padding bg-cream">
      <div className="section-container grid gap-6 lg:grid-cols-2">
        <article className="flex flex-col rounded-3xl bg-navy p-8 text-white sm:p-10">
          <span className="grid size-12 place-items-center rounded-xl bg-gold/15 text-gold">
            <CreditCard className="size-6" aria-hidden="true" />
          </span>
          <p className="eyebrow mt-6">Financing</p>
          <h2 className="mt-2 text-3xl font-extrabold">New system now. Easy payments later.</h2>
          <p className="mt-4 flex-1 text-white/75">
            {site.financing.headline}. Check your options in minutes with no impact to your credit score — and often pay less
            per month than you’re spending on repairs.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="gold" size="lg">
              <Link to="/financing">
                See financing options <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <p className="mt-5 text-xs text-white/50">{site.financing.disclaimer}</p>
        </article>

        <article className="flex flex-col rounded-3xl border-2 border-gold bg-white p-8 sm:p-10">
          <div className="flex items-start justify-between gap-4">
            <span className="grid size-12 place-items-center rounded-xl bg-gold text-navy">
              <Crown className="size-6" aria-hidden="true" />
            </span>
            <p className="text-right">
              <span className="text-4xl font-extrabold text-navy">{site.comfortClub.price}</span>
              <span className="font-semibold text-muted-foreground">{site.comfortClub.period}</span>
            </p>
          </div>
          <p className="eyebrow mt-6">Comfort Club</p>
          <h2 className="mt-2 text-3xl font-extrabold text-navy">Never wait in line during a heat wave again.</h2>
          <ul className="mt-5 flex-1 space-y-3">
            {site.comfortClub.perks.map((perk) => (
              <li key={perk} className="flex gap-2.5 font-medium">
                <Check className="mt-0.5 size-5 shrink-0 text-call" aria-hidden="true" />
                {perk}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button asChild variant="navy" size="lg">
              <Link to="/financing" hash="comfort-club">
                Join the Comfort Club <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </article>
      </div>
    </section>
  )
}
