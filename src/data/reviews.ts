/**
 * ⚠️ SAMPLE REVIEWS — placeholder copy for layout only.
 * Replace every entry with real, attributable customer reviews (e.g. pulled
 * from the Google Business Profile) before launch. Publishing invented
 * reviews is deceptive and violates FTC rules.
 */
export interface Review {
  id: string
  author: string
  city: string
  rating: 1 | 2 | 3 | 4 | 5
  date: string
  text: string
  /** Service slug this review is about, for service pages */
  service?: string
}

export const reviews: Review[] = [
  { id: 'r1', author: 'Megan R.', city: 'Olathe', rating: 5, date: '2 weeks ago', service: 'ac-repair', text: 'AC died on a 100° Saturday. Called at 9am, tech was here by noon, and we were cold again before lunch was over. He showed me the burnt capacitor and the price before touching anything.' },
  { id: 'r2', author: 'James T.', city: 'Overland Park', rating: 5, date: '1 month ago', service: 'hvac-installation', text: 'Got three quotes for a new system. Aether was the only one that actually measured the house instead of just matching the old unit. Install took one day and the crew left the basement cleaner than they found it.' },
  { id: 'r3', author: 'Priya S.', city: 'Lenexa', rating: 5, date: '3 weeks ago', service: 'heating-repair', text: 'Furnace quit at 11pm in January with a newborn in the house. They answered on the second ring and had someone here in under an hour. Can’t say enough.' },
  { id: 'r4', author: 'Dan K.', city: 'Kansas City, MO', rating: 5, date: '2 months ago', service: 'maintenance', text: 'Joined the Comfort Club after my first tune-up. The tech caught a cracked drain line that would have flooded my finished basement. Paid for itself day one.' },
  { id: 'r5', author: 'Angela M.', city: 'Shawnee', rating: 5, date: '1 month ago', service: 'indoor-air-quality', text: 'My son’s allergies were brutal every spring. They installed a whole-home purifier and the difference was noticeable in a week. No upsell, just explained the options.' },
  { id: 'r6', author: 'Chris W.', city: 'Leawood', rating: 5, date: '5 days ago', service: 'heat-pumps', text: 'Switched to a dual-fuel heat pump on their recommendation. Our first winter bill was noticeably lower and they walked us through the tax credit paperwork.' },
  { id: 'r7', author: 'Laura B.', city: 'Prairie Village', rating: 5, date: '3 months ago', service: 'ac-repair', text: 'Old house, weird ductwork, two other companies said “replace everything.” Aether fixed the actual problem for a fraction of that. Honest people.' },
  { id: 'r8', author: 'Marcus J.', city: 'Lee’s Summit', rating: 4, date: '2 months ago', service: 'heating-repair', text: 'Couldn’t get same-day because of a cold snap, but they called back in 10 minutes, gave me a real window for the next morning and showed up early. Fair price.' },
  { id: 'r9', author: 'Sarah P.', city: 'Olathe', rating: 5, date: '6 days ago', service: 'hvac-installation', text: 'Financing was easy and the monthly payment is less than what we were spending on repairs. The new system is so quiet we check to see if it’s running.' },
]

export function reviewsFor(opts: { service?: string; city?: string; limit?: number }) {
  let list = reviews
  if (opts.service) list = list.filter((r) => r.service === opts.service)
  if (opts.city) {
    const city = opts.city
    list = list.filter((r) => r.city.startsWith(city))
  }
  if (list.length < 3) {
    const extra = reviews.filter((r) => !list.includes(r))
    list = [...list, ...extra]
  }
  return list.slice(0, opts.limit ?? 3)
}
