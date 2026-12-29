import { createFileRoute } from '@tanstack/react-router'
import { FinalCta } from '@/components/shared/final-cta'
import { GuaranteeGrid } from '@/components/shared/guarantees'
import { PageHero } from '@/components/shared/page-hero'
import { SectionHeading } from '@/components/shared/section-heading'
import { site, yearsInBusiness } from '@/config/site'
import { team } from '@/data/team'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/about')({
  head: () =>
    seo({
      title: 'About Aether Comfort — Family-Owned HVAC in Olathe Since 2006',
      description: 'Meet the family and technicians behind Aether Comfort. Locally owned in Olathe, KS — not a franchise, not private equity.',
    }),
  component: AboutPage,
})

const stats = [
  { value: `${yearsInBusiness}+`, label: 'Years in Kansas City' },
  { value: `${site.rating}★`, label: `${site.reviewCount}+ reviews` },
  { value: '24/7', label: 'Emergency service' },
  { value: `${site.callbackMinutes} min`, label: 'Callback promise' },
]

function AboutPage() {
  return (
    <>
      <PageHero
        current="About"
        eyebrow="Our story"
        title="One van, one promise, and a lot of Kansas City summers"
        description={`${site.name} started in ${site.foundedYear} out of a garage in Olathe with a simple idea: show up when we say we will, and tell people the price before we touch anything. That’s still the whole business plan.`}
      />

      <section className="border-b bg-white">
        <dl className="section-container grid grid-cols-2 gap-6 py-10 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <dd className="text-4xl font-extrabold text-navy">{s.value}</dd>
              <dt className="mt-1 text-sm font-medium text-muted-foreground">{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="section-padding bg-cream">
        <div className="section-container">
          <SectionHeading
            eyebrow="The team"
            title="The people who show up at your door"
            description="Every technician is a full-time, NATE-certified, background-checked employee. We don’t subcontract your home to strangers."
          />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <li key={m.name} className="overflow-hidden rounded-2xl border bg-white shadow-sm">
                {/* TODO: replace with a real team photo (WebP, 4:5, ~600px wide) */}
                <div className="navy-surface grid aspect-[4/5] place-items-center" role="img" aria-label={`Photo of ${m.name} coming soon`}>
                  <span className="text-6xl font-extrabold text-gold/80">
                    {m.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-extrabold text-navy">{m.name}</h3>
                  <p className="text-sm font-semibold text-gold">{m.role} · {m.years} yrs</p>
                  <p className="mt-3 text-muted-foreground">{m.bio}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="navy-surface section-padding">
        <div className="section-container">
          <SectionHeading tone="light" eyebrow="What we stand behind" title="Our promises, in writing" />
          <div className="mt-12">
            <GuaranteeGrid />
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  )
}
