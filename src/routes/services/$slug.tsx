import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { AlertTriangle, CheckCircle2, MapPin } from 'lucide-react'
import { ReviewsSection } from '@/components/home/reviews-section'
import { FaqList } from '@/components/shared/faq-list'
import { FinalCta } from '@/components/shared/final-cta'
import { LeadForm } from '@/components/shared/lead-form'
import { PageHero } from '@/components/shared/page-hero'
import { SectionHeading } from '@/components/shared/section-heading'
import { ServicesGrid } from '@/components/shared/services-grid'
import { CallButton } from '@/components/shared/cta-buttons'
import { serviceAreas } from '@/data/areas'
import { reviewsFor } from '@/data/reviews'
import { getService } from '@/data/services'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/services/$slug')({
  loader: ({ params }) => {
    const service = getService(params.slug)
    if (!service) throw notFound()
    return { service }
  },
  head: ({ loaderData }) => (loaderData ? seo({ title: loaderData.service.seoTitle, description: loaderData.service.metaDescription }) : {}),
  component: ServicePage,
})

function ServicePage() {
  const { service } = Route.useLoaderData()
  const Icon = service.icon

  return (
    <>
      <PageHero
        parent={{ to: '/services', label: 'Services' }}
        current={service.name}
        eyebrow={`${service.name} · Kansas City & Johnson County`}
        title={service.headline}
        description={service.intro}
        aside={<LeadForm source={`service-${service.slug}`} defaultService={service.name} title={`Book ${service.name}`} />}
      />

      <section className="section-padding bg-white">
        <div className="section-container grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="grid size-12 place-items-center rounded-xl bg-navy text-gold">
              <Icon className="size-6" aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-3xl font-extrabold text-navy">Signs it’s time to call</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {service.signs.map((sign) => (
                <li key={sign} className="flex gap-2.5 rounded-xl bg-cream p-4 font-medium">
                  <AlertTriangle className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden="true" />
                  {sign}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-navy p-8 text-white sm:p-10">
            <h2 className="text-3xl font-extrabold">What every visit includes</h2>
            <ul className="mt-6 space-y-4">
              {service.includes.map((item) => (
                <li key={item} className="flex gap-3 text-lg text-white/85">
                  <CheckCircle2 className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-white/10 pt-8">
              <p className="font-semibold">Not sure what’s wrong? Describe it on the phone — we’ll tell you honestly if it can wait.</p>
              <CallButton showNumber className="mt-5 w-full sm:w-auto" />
            </div>
          </div>
        </div>
      </section>

      <ReviewsSection
        className="section-padding bg-cream"
        title={`What customers say about our ${service.name.toLowerCase()}`}
        reviews={reviewsFor({ service: service.slug, limit: 3 })}
      />

      <section className="section-padding bg-white">
        <div className="section-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading align="left" eyebrow="FAQ" title={`${service.name} questions, answered`} />
            <p className="mt-6 flex items-start gap-2 text-muted-foreground">
              <MapPin className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden="true" />
              <span>
                {service.name} available in{' '}
                {serviceAreas.slice(0, 6).map((a, i) => (
                  <span key={a.slug}>
                    <Link to="/service-areas/$slug" params={{ slug: a.slug }} className="font-semibold text-navy hover:underline">
                      {a.city}
                    </Link>
                    {i < 5 ? ', ' : ''}
                  </span>
                ))}{' '}
                and the rest of the{' '}
                <Link to="/service-areas" className="font-semibold text-navy hover:underline">KC metro</Link>.
              </span>
            </p>
          </div>
          <FaqList faqs={service.faqs} />
        </div>
      </section>

      <section className="section-padding bg-cream">
        <div className="section-container">
          <SectionHeading eyebrow="More services" title="We handle the rest, too" />
          <ServicesGrid exclude={service.slug} className="mt-10" />
        </div>
      </section>

      <FinalCta title={<>Need {service.name.toLowerCase()} today? <span className="text-gold">Let’s get it fixed.</span></>} />
    </>
  )
}
