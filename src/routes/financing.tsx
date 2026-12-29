import { createFileRoute } from '@tanstack/react-router'
import { Check, ClipboardCheck, Crown, FileSignature, Wrench } from 'lucide-react'
import { FaqList } from '@/components/shared/faq-list'
import { FinalCta } from '@/components/shared/final-cta'
import { LeadForm } from '@/components/shared/lead-form'
import { PageHero } from '@/components/shared/page-hero'
import { SectionHeading } from '@/components/shared/section-heading'
import { CallButton } from '@/components/shared/cta-buttons'
import { site } from '@/config/site'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/financing')({
  head: () =>
    seo({
      title: 'HVAC Financing & Comfort Club Maintenance Plan — Kansas City',
      description: 'Low monthly payments and 0% APR options on new heating and cooling systems, plus the Comfort Club maintenance plan with priority service and repair discounts.',
    }),
  component: FinancingPage,
})

const steps = [
  { icon: ClipboardCheck, title: 'Get your fixed quote', text: 'A free in-home estimate with good, better and best options — all at fixed prices.' },
  { icon: FileSignature, title: 'Apply in minutes', text: 'Check your options on a tablet or your phone. A soft check won’t affect your credit score.' },
  { icon: Wrench, title: 'Get comfortable', text: 'Most installs are done in one day. Your first payment usually isn’t due for 30 days or more.' },
]

const faqs = [
  { q: 'Will checking my options hurt my credit?', a: 'Pre-qualifying uses a soft credit check, which does not affect your score. A hard check only happens if you choose to accept an offer.' },
  { q: 'Can I finance a repair, or just new systems?', a: 'Larger repairs can be financed too. Ask your technician — they will show you the options before any work starts.' },
  { q: 'Can I pay it off early?', a: 'Yes. Our financing partners do not charge prepayment penalties.' },
  { q: 'Can I cancel the Comfort Club?', a: 'Yes, anytime. There are no long-term contracts.' },
]

function FinancingPage() {
  return (
    <>
      <PageHero
        current="Financing"
        eyebrow="Financing & Comfort Club"
        title="A new system shouldn’t wreck your budget"
        description={`${site.financing.headline}. Many customers pay less each month than they were spending on repairs for an old, failing system.`}
        aside={<LeadForm source="financing" defaultService="HVAC Installation" title="Get a free estimate" submitLabel="Request Free Estimate" />}
      >
        <p className="mt-4 text-xs text-white/50">{site.financing.disclaimer}</p>
      </PageHero>

      <section className="section-padding bg-white">
        <div className="section-container">
          <SectionHeading eyebrow="How it works" title="Three steps to a comfortable home" />
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="relative rounded-2xl border bg-cream p-7">
                <span className="absolute top-6 right-6 text-5xl font-extrabold text-navy/10" aria-hidden="true">{i + 1}</span>
                <span className="grid size-12 place-items-center rounded-xl bg-navy text-gold">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-extrabold text-navy">{title}</h3>
                <p className="mt-2 text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="comfort-club" className="navy-surface section-padding scroll-mt-28">
        <div className="section-container grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Comfort Club</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Priority service for less than a pizza a month.</h2>
            <p className="mt-5 text-lg text-white/75">
              When a heat wave hits, our phones light up. Comfort Club members go to the front of the line — and their systems are far
              less likely to break in the first place.
            </p>
            <CallButton label="Call to join" showNumber className="mt-8" />
          </div>
          <div className="rounded-3xl bg-white p-8 text-foreground shadow-2xl sm:p-10">
            <div className="flex items-center justify-between">
              <span className="grid size-12 place-items-center rounded-xl bg-gold text-navy">
                <Crown className="size-6" aria-hidden="true" />
              </span>
              <p>
                <span className="text-5xl font-extrabold text-navy">{site.comfortClub.price}</span>
                <span className="font-semibold text-muted-foreground">{site.comfortClub.period}</span>
              </p>
            </div>
            <ul className="mt-8 space-y-4">
              {site.comfortClub.perks.map((perk) => (
                <li key={perk} className="flex gap-3 text-lg font-medium">
                  <Check className="mt-1 size-5 shrink-0 text-call" aria-hidden="true" />
                  {perk}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-muted-foreground">Cancel anytime. No long-term contract.</p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-cream">
        <div className="section-container max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Financing questions" />
          <div className="mt-10">
            <FaqList faqs={faqs} />
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  )
}
