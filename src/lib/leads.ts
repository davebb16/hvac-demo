import type { Lead } from '@/types/lead'

/** Strips everything but digits; US numbers must have 10 (or 11 with leading 1). */
export function isValidPhone(phone: string) {
  const digits = phone.replace(/\D/g, '')
  return digits.length === 10 || (digits.length === 11 && digits.startsWith('1'))
}

/** Formats as (816) 555-0142 while typing. */
export function formatPhone(input: string) {
  const d = input.replace(/\D/g, '').replace(/^1/, '').slice(0, 10)
  if (d.length < 4) return d
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`
}

export async function submitLead(lead: Lead): Promise<void> {
  const endpoint = import.meta.env.VITE_LEAD_ENDPOINT
  if (!endpoint) {
    // No backend configured yet: simulate success so the UX can be tested.
    if (import.meta.env.DEV) console.info('[lead] VITE_LEAD_ENDPOINT not set; lead not sent', lead)
    await new Promise((r) => setTimeout(r, 600))
    return
  }
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...lead, submittedAt: new Date().toISOString() }),
  })
  if (!res.ok) throw new Error(`Lead submission failed (${res.status})`)
}
