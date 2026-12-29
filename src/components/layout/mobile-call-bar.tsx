import { CalendarCheck, Phone } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { site } from '@/config/site'

/** Fixed bottom bar on phones: the two highest-intent actions, always one tap away. */
export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-navy/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={site.phone.href}
          className="flex h-13 items-center justify-center gap-2 rounded-lg bg-call text-base font-bold text-white shadow-lg shadow-call/30 active:bg-call-hover"
        >
          <Phone className="size-5" aria-hidden="true" /> Call Now
        </a>
        <Link
          to="/contact"
          className="flex h-13 items-center justify-center gap-2 rounded-lg bg-gold text-base font-bold text-gold-foreground active:bg-gold-light"
        >
          <CalendarCheck className="size-5" aria-hidden="true" /> Book Online
        </Link>
      </div>
    </div>
  )
}
