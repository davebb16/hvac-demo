import type { ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Logo } from '@/components/layout/logo'
import { site } from '@/config/site'
import { serviceAreas } from '@/data/areas'
import { services } from '@/data/services'

const companyLinks = [
  { to: '/about', label: 'About Us' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/financing', label: 'Financing' },
  { to: '/contact', label: 'Contact & Booking' },
] as const

const currentYear = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="bg-navy-900 text-white/75">
      <div className="section-container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 text-sm leading-relaxed">
            Family-owned heating & cooling for the Kansas City metro since {site.foundedYear}. Not a franchise. Not private equity.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            <li className="flex gap-2.5">
              <Phone className="size-4 shrink-0 text-gold" aria-hidden="true" />
              <a href={site.phone.href} className="font-bold text-white hover:underline">{site.phone.display}</a>
            </li>
            <li className="flex gap-2.5">
              <Mail className="size-4 shrink-0 text-gold" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className="hover:underline">{site.email}</a>
            </li>
            <li className="flex gap-2.5">
              <MapPin className="size-4 shrink-0 text-gold" aria-hidden="true" />
              <span>
                {site.address.street}, {site.address.city}, {site.address.region} {site.address.postalCode}
              </span>
            </li>
            <li className="flex gap-2.5">
              <Clock className="size-4 shrink-0 text-gold" aria-hidden="true" />
              <span>
                {site.hours.office}
                <br />
                {site.hours.emergency}
              </span>
            </li>
          </ul>
        </div>

        <FooterList title="Services">
          {services.map((s) => (
            <li key={s.slug}>
              <Link to="/services/$slug" params={{ slug: s.slug }} className="hover:text-white">{s.name}</Link>
            </li>
          ))}
        </FooterList>

        <FooterList title="Service Areas">
          {serviceAreas.slice(0, 8).map((a) => (
            <li key={a.slug}>
              <Link to="/service-areas/$slug" params={{ slug: a.slug }} className="hover:text-white">
                {a.city}, {a.state}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/service-areas" className="font-semibold text-gold hover:underline">All areas →</Link>
          </li>
        </FooterList>

        <FooterList title="Company">
          {companyLinks.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="hover:text-white">{l.label}</Link>
            </li>
          ))}
        </FooterList>
      </div>

      <div className="border-t border-white/10">
        <div className="section-container flex flex-col gap-2 py-6 text-xs text-white/50 sm:flex-row sm:justify-between">
          <p>© {currentYear} {site.legalName}. All rights reserved.</p>
          <p>{site.licenseNumber} · Licensed & insured in Kansas and Missouri</p>
        </div>
      </div>
    </footer>
  )
}

function FooterList({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-sm font-bold tracking-wider text-white uppercase">{title}</h2>
      <ul className="mt-4 space-y-2.5 text-sm">{children}</ul>
    </div>
  )
}
