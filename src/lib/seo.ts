import { site } from '@/config/site'

/** Builds the `head` object for a TanStack Router route. */
export function seo({ title, description }: { title: string; description: string }) {
  const fullTitle = title.includes(site.name) ? title : `${title} | ${site.name}`
  return {
    meta: [
      { title: fullTitle },
      { name: 'description', content: description },
      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }
}
