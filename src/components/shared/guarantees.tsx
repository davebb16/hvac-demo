import { BadgeDollarSign, CalendarCheck, HeartHandshake, Home, ShieldCheck, UserCheck } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { site } from '@/config/site'

interface Guarantee {
  icon: LucideIcon
  title: string
  text: string
}

export const guarantees: Guarantee[] = [
  { icon: CalendarCheck, title: 'Same-day service', text: 'Call before 2pm and we’ll be there today. After hours? We’re on call 24/7.' },
  { icon: BadgeDollarSign, title: 'Upfront, flat-rate pricing', text: 'You approve the exact price in writing before we start. No hourly meter, no surprises.' },
  { icon: UserCheck, title: 'Licensed, certified techs', text: 'NATE-certified, background-checked, drug-tested employees — never subcontractors.' },
  { icon: ShieldCheck, title: 'Warranties that mean it', text: '1-year parts & labor on repairs. 10-year parts & labor on new installs.' },
  { icon: Home, title: 'Clean-home promise', text: 'Boot covers, drop cloths and a full cleanup. We leave it better than we found it.' },
  { icon: HeartHandshake, title: 'Family-owned', text: `Local since ${site.foundedYear}. Not private equity, not a franchise — just neighbors who answer the phone.` },
]

export function GuaranteeGrid() {
  return (
    <ul className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
      {guarantees.map(({ icon: Icon, title, text }) => (
        <li key={title} className="flex gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold">
            <Icon className="size-6" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-lg font-extrabold text-white">{title}</h3>
            <p className="mt-1.5 text-white/70">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
