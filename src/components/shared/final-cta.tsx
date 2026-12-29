import type { ReactNode } from 'react'
import { BookButton, CallButton } from '@/components/shared/cta-buttons'
import { site } from '@/config/site'

interface FinalCtaProps {
  title?: ReactNode
  description?: ReactNode
}

export function FinalCta({
  title = (
    <>
      Too hot? Too cold? <span className="text-gold">We can be there today.</span>
    </>
  ),
  description = `Call now and talk to a real person in Olathe — day or night. Or book online and we’ll confirm your window within ${site.callbackMinutes} minutes.`,
}: FinalCtaProps) {
  return (
    <section className="navy-surface">
      <div className="section-container py-16 text-center sm:py-20">
        <h2 className="mx-auto max-w-3xl text-3xl font-extrabold sm:text-5xl">{title}</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-white/75">{description}</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <CallButton showNumber />
          <BookButton />
        </div>
        <p className="mt-6 text-sm text-white/55">{site.hours.emergency}</p>
      </div>
    </section>
  )
}
