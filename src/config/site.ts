/**
 * Single source of truth for business facts.
 *
 * ⚠️ PLACEHOLDERS: every value marked TODO must be replaced with the real,
 * verifiable figure before launch. Ratings, review counts, badges and
 * licence numbers are legal claims — only publish what is true.
 */
export const site = {
  name: 'Aether Comfort',
  legalName: 'Aether Comfort Heating & Air, LLC', // TODO: confirm legal name
  tagline: 'Heating & Air',
  url: 'https://www.aethercomfort.com', // TODO: real domain

  phone: {
    display: '(816) 555-0142', // TODO: real tracking number (555-01xx is a reserved fake)
    href: 'tel:+18165550142',
  },
  email: 'service@aethercomfort.com', // TODO

  address: {
    street: '1200 E Santa Fe St', // TODO
    city: 'Olathe',
    region: 'KS',
    postalCode: '66061',
  },

  hours: {
    office: 'Mon–Sat, 7am–7pm',
    emergency: '24/7 emergency service, including holidays',
  },

  // Trust signals — TODO: verify every number before launch
  rating: 4.9,
  reviewCount: 800,
  foundedYear: 2006,
  licenseNumber: 'KS Mechanical Lic. #000000', // TODO
  callbackMinutes: 15,

  // Comfort Club maintenance plan — TODO: confirm price + benefits
  comfortClub: {
    price: '$19',
    period: '/mo',
    perks: [
      'Two precision tune-ups a year',
      'Priority scheduling — skip the line',
      'No after-hours or weekend surcharges',
      '15% off all repairs',
    ],
  },

  // Financing — TODO: confirm with lender; keep the disclaimer accurate
  financing: {
    headline: 'Low monthly payments, 0% APR options',
    disclaimer: 'Financing subject to credit approval. Terms, rates and promotional periods vary; ask for details.',
  },

  badges: [
    { label: 'BBB A+ Accredited', short: 'BBB A+' },
    { label: 'NATE-Certified Technicians', short: 'NATE Certified' },
    { label: 'Licensed & Insured', short: 'Licensed & Insured' },
  ],
} as const

export const yearsInBusiness = new Date().getFullYear() - site.foundedYear

export const navLinks = [
  { to: '/services', label: 'Services' },
  { to: '/service-areas', label: 'Service Areas' },
  { to: '/financing', label: 'Financing' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/about', label: 'About' },
] as const
