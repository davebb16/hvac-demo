import { createFileRoute } from '@tanstack/react-router'
import { Clock, Mail, MapPin, Phone, Siren } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { LeadForm } from '@/components/shared/lead-form'
import { PageHero } from '@/components/shared/page-hero'
import { CallButton } from '@/components/shared/cta-buttons'
import { site } from '@/config/site'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/contact')({
  head: () =>
    seo({
      title: 'Book HVAC Service Online — Kansas City & Olathe',
      description: `Book heating or cooling service online or call ${site.phone.display}. Same-day appointments and 24/7 emergency service across the Kansas City metro.`,
    }),
  component: ContactPage,
})

function ContactPage() {
  return (
    <>
      <PageHero
        current="Book Service"
        eyebrow="Book service"
        title="Let’s get your home comfortable again"
        description={`Tell us what’s going on and we’ll call within ${site.callbackMinutes} minutes to confirm a time. Urgent? Calling is fastest.`}
        hideCtas
        aside={<LeadForm source="contact" withDetails title="Book Online" submitLabel="Book My Appointment" />}
      >
        <div className="mt-8 rounded-2xl border border-white/15 bg-white/5 p-6">
          <p className="flex items-center gap-2 font-bold text-white">
            <Siren className="size-5 text-gold" aria-hidden="true" /> No heat, no AC, or a water leak?
          </p>
          <p className="mt-1.5 text-white/70">Skip the form. A technician is on call right now.</p>
          <CallButton showNumber className="mt-5 w-full sm:w-auto" />
        </div>
      </PageHero>

      <section className="section-padding bg-cream">
        <div className="section-container grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <InfoCard icon={Phone} title="Call us">
            <a href={site.phone.href} className="text-lg font-extrabold text-navy hover:underline">{site.phone.display}</a>
          </InfoCard>
          <InfoCard icon={Clock} title="Hours">
            {site.hours.office}
            <br />
            {site.hours.emergency}
          </InfoCard>
          <InfoCard icon={MapPin} title="Shop">
            {site.address.street}
            <br />
            {site.address.city}, {site.address.region} {site.address.postalCode}
          </InfoCard>
          <InfoCard icon={Mail} title="Email">
            <a href={`mailto:${site.email}`} className="font-semibold text-navy hover:underline">{site.email}</a>
            <br />
            <span className="text-sm">For non-urgent questions</span>
          </InfoCard>
        </div>
      </section>
    </>
  )
}

function InfoCard({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border bg-white p-6">
      <span className="grid size-11 place-items-center rounded-xl bg-navy text-gold">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <h2 className="mt-4 font-extrabold text-navy">{title}</h2>
      <p className="mt-1.5 text-muted-foreground">{children}</p>
    </div>
  )
}
