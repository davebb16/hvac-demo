import { Link } from '@tanstack/react-router'
import { Clock, Menu, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Logo } from '@/components/layout/logo'
import { BookButton, CallButton } from '@/components/shared/cta-buttons'
import { navLinks, site } from '@/config/site'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy text-white shadow-lg shadow-navy-900/20">
      {/* Urgency strip */}
      <div className="hidden border-b border-white/10 bg-navy-900 md:block">
        <div className="section-container flex h-9 items-center justify-between text-xs font-medium text-white/75">
          <p className="flex items-center gap-2">
            <span className="size-2 animate-pulse rounded-full bg-call" aria-hidden="true" />
            Technicians on call now — 24/7 emergency service across the Kansas City metro
          </p>
          <p className="flex items-center gap-1.5">
            <Clock className="size-3.5" aria-hidden="true" /> Office {site.hours.office}
          </p>
        </div>
      </div>

      <div className="section-container flex h-16 items-center justify-between gap-4 lg:h-20">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="rounded-md px-3 py-2 text-sm font-semibold transition-colors"
                  activeProps={{ className: 'text-gold' }}
                  inactiveProps={{ className: 'text-white/80 hover:text-white' }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a href={site.phone.href} className="group hidden items-center gap-3 md:flex" aria-label={`Call ${site.phone.display}`}>
            <span className="grid size-10 place-items-center rounded-full bg-call text-white transition-colors group-hover:bg-call-hover">
              <Phone className="size-4" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block text-[0.68rem] font-bold tracking-wider text-gold uppercase">Call 24/7</span>
              <span className="block text-lg font-extrabold tabular-nums xl:text-xl">{site.phone.display}</span>
            </span>
          </a>
          <BookButton size="lg" className="hidden sm:inline-flex" />

          {/* Mobile: one-tap call + menu */}
          <Button asChild variant="call" size="icon" className="size-11 md:hidden">
            <a href={site.phone.href} aria-label={`Call ${site.phone.display}`}>
              <Phone aria-hidden="true" />
            </a>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline-light" size="icon" className="size-11 lg:hidden" aria-label="Open menu">
                <Menu aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-sm border-white/10 bg-navy text-white">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <SheetDescription className="sr-only">Site navigation and contact options</SheetDescription>
              <Logo className="mt-1" />
              <nav aria-label="Mobile" className="mt-8">
                <ul className="space-y-1">
                  {[{ to: '/', label: 'Home' } as const, ...navLinks, { to: '/contact', label: 'Contact' } as const].map((link) => (
                    <li key={link.to}>
                      <SheetClose asChild>
                        <Link
                          to={link.to}
                          className="block rounded-lg px-3 py-3 text-lg font-semibold hover:bg-white/10"
                          activeOptions={{ exact: link.to === '/' }}
                          activeProps={{ className: 'bg-white/10 text-gold' }}
                          inactiveProps={{ className: 'text-white/85' }}
                        >
                          {link.label}
                        </Link>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-8 space-y-3">
                <CallButton className="w-full" showNumber />
                <SheetClose asChild>
                  <BookButton className="w-full" />
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
