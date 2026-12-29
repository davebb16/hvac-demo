import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { GuaranteeGrid } from '@/components/shared/guarantees'
import { site, yearsInBusiness } from '@/config/site'

export function WhyChooseUs() {
  return (
    <section className="navy-surface section-padding">
      <div className="section-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="eyebrow">Why Kansas City calls us</p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Family-owned. Not a franchise. <span className="text-gold">Not private equity.</span>
          </h2>
          <p className="mt-5 text-lg text-white/75">
            Investor-owned HVAC chains are built to hit sales quotas. We’re built to keep you as a customer for the next{' '}
            {yearsInBusiness} years — which means fixing what’s broken, pricing it honestly, and standing behind the work.
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-white/10 pt-8">
            <div>
              <dt className="text-sm text-white/60">Customer rating</dt>
              <dd className="mt-1 text-3xl font-extrabold text-gold">{site.rating}★</dd>
            </div>
            <div>
              <dt className="text-sm text-white/60">Callback time</dt>
              <dd className="mt-1 text-3xl font-extrabold text-gold">{site.callbackMinutes} min</dd>
            </div>
          </dl>
          <Link to="/about" className="mt-8 inline-flex items-center gap-1.5 font-bold text-gold hover:underline">
            Meet the family <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <GuaranteeGrid />
      </div>
    </section>
  )
}
