import { createRootRouteWithContext, HeadContent, Link, Outlet } from '@tanstack/react-router'
import type { QueryClient } from '@tanstack/react-query'
import { MobileCallBar } from '@/components/layout/mobile-call-bar'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { BookButton, CallButton } from '@/components/shared/cta-buttons'
import { JsonLd } from '@/components/shared/json-ld'
import { site } from '@/config/site'
import { serviceAreas } from '@/data/areas'

interface RouterContext {
  queryClient: QueryClient
}

const localBusiness = {
  '@context': 'https://schema.org',
  '@type': 'HVACBusiness',
  name: site.name,
  url: site.url,
  telephone: site.phone.href.replace('tel:', ''),
  email: site.email,
  foundingDate: String(site.foundedYear),
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: 'US',
  },
  areaServed: serviceAreas.map((a) => ({ '@type': 'City', name: `${a.city}, ${a.state}` })),
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: site.rating, reviewCount: site.reviewCount },
}

export const Route = createRootRouteWithContext<RouterContext>()({
  head: () => ({
    meta: [
      { title: `${site.name} | Same-Day HVAC Repair in Kansas City & Olathe` },
      {
        name: 'description',
        content: 'Same-day AC and furnace repair, 24/7 emergency service, and new system installs across the Kansas City metro. Family-owned, upfront pricing.',
      },
    ],
  }),
  component: RootLayout,
  notFoundComponent: NotFound,
})

function RootLayout() {
  return (
    <>
      <HeadContent />
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-gold px-4 py-2 font-bold text-navy focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <div className="flex min-h-screen flex-col bg-background pb-[76px] text-foreground md:pb-0">
        <SiteHeader />
        <main id="main" className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
      <MobileCallBar />
      <JsonLd data={localBusiness} />
    </>
  )
}

function NotFound() {
  return (
    <section className="section-container section-padding text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-4xl font-extrabold text-navy">We couldn’t find that page.</h1>
      <p className="mx-auto mt-4 max-w-md text-muted-foreground">
        But if your heat or AC is out, we can still help — right now.
      </p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <CallButton showNumber />
        <BookButton />
      </div>
      <Link to="/" className="mt-8 inline-block font-bold text-navy underline">Back to the homepage</Link>
    </section>
  )
}
