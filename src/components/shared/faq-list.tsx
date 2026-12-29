import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { JsonLd } from '@/components/shared/json-ld'
import type { Faq } from '@/data/services'

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <>
      <Accordion type="single" collapsible className="divide-y divide-border rounded-2xl border bg-white px-5 sm:px-6">
        {faqs.map((f) => (
          <AccordionItem key={f.q} value={f.q} className="border-0">
            <AccordionTrigger className="py-5 text-left text-base font-bold text-navy hover:no-underline">{f.q}</AccordionTrigger>
            <AccordionContent className="pb-5 text-base text-muted-foreground">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        }}
      />
    </>
  )
}
