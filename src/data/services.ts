import type { LucideIcon } from 'lucide-react'
import { Fan, Flame, Snowflake, Wind, Wrench, ThermometerSun } from 'lucide-react'

export interface Faq {
  q: string
  a: string
}

export interface Service {
  slug: string
  name: string
  /** Name as it appears in a local search, e.g. "AC Repair in Kansas City" */
  seoTitle: string
  metaDescription: string
  icon: LucideIcon
  /** One-line benefit for cards */
  benefit: string
  headline: string
  intro: string
  /** Symptoms that tell a homeowner to call */
  signs: string[]
  /** What the visit includes */
  includes: string[]
  faqs: Faq[]
}

export const services: Service[] = [
  {
    slug: 'ac-repair',
    name: 'AC Repair',
    seoTitle: 'AC Repair in Kansas City & Olathe — Same-Day Service',
    metaDescription:
      'Air conditioner down? Aether Comfort fixes most AC problems same day across Kansas City and Johnson County. Upfront pricing, 24/7 emergency repair.',
    icon: Snowflake,
    benefit: 'Cool again today. Most repairs finished on the first visit.',
    headline: 'AC Repair in Kansas City, Done Today',
    intro:
      'When it is 98° in July, a warm house is not an inconvenience — it is an emergency. Our trucks carry the parts behind most failures, so the technician who diagnoses your AC is usually the one who fixes it, the same day.',
    signs: [
      'Air from the vents is warm or barely cool',
      'Outdoor unit is humming but the fan won’t spin',
      'Water pooling around the indoor unit',
      'Breaker trips when the AC kicks on',
      'Ice on the copper lines or coil',
      'Energy bill jumped with no change in use',
    ],
    includes: [
      'Full-system diagnostic with a written, flat-rate quote',
      'Capacitors, contactors, motors and common parts on the truck',
      'Refrigerant leak search and charge check',
      '1-year parts & labor warranty on every repair',
    ],
    faqs: [
      {
        q: 'How fast can you get here?',
        a: 'Most calls placed before 2pm get a same-day window. After hours, our on-call technicians handle no-cool emergencies 24/7.',
      },
      {
        q: 'Do you charge a diagnostic fee?',
        a: 'Yes, a flat diagnostic fee that we credit toward the repair if you go ahead. You approve the full price before any work starts.',
      },
      {
        q: 'Should I repair or replace my AC?',
        a: 'If the system is under 10 years old and the repair is under a third of replacement cost, repair almost always wins. We will show you both numbers and let you decide — no pressure.',
      },
    ],
  },
  {
    slug: 'heating-repair',
    name: 'Heating Repair',
    seoTitle: 'Furnace & Heating Repair in Kansas City — 24/7',
    metaDescription:
      'No heat? Aether Comfort repairs furnaces, heat pumps and boilers across the Kansas City metro, 24/7. Same-day appointments and upfront pricing.',
    icon: Flame,
    benefit: 'Heat back on fast, day or night, with a safety check included.',
    headline: 'Furnace & Heating Repair, 24/7',
    intro:
      'A furnace never fails on a mild afternoon. Our technicians are on call around the clock through Kansas City winters, and every heating repair includes a carbon monoxide and heat-exchanger safety check.',
    signs: [
      'Furnace runs but blows cold air',
      'System short-cycles on and off',
      'Burning, electrical or rotten-egg smell',
      'Loud banging, squealing or rattling',
      'Some rooms are freezing, others are fine',
      'Pilot or igniter won’t light',
    ],
    includes: [
      'Ignition, flame sensor and blower diagnostics',
      'Carbon monoxide and heat-exchanger safety check',
      'Flat-rate pricing approved before work begins',
      '1-year parts & labor warranty on every repair',
    ],
    faqs: [
      {
        q: 'Is it safe to run my furnace if I smell gas?',
        a: 'No. Leave the house, then call your gas utility from outside. Once they clear it, call us and we will find the cause.',
      },
      {
        q: 'Do you repair all brands?',
        a: 'Yes — Carrier, Trane, Lennox, Goodman, Rheem, American Standard, Amana and more.',
      },
      {
        q: 'Do you charge extra for nights and weekends?',
        a: 'After-hours emergency visits carry a set surcharge that we tell you on the phone, before we roll a truck. No surprises.',
      },
    ],
  },
  {
    slug: 'hvac-installation',
    name: 'HVAC Installation',
    seoTitle: 'AC & Furnace Installation in Kansas City — Upfront Pricing',
    metaDescription:
      'New AC or furnace installed in as little as one day. Free in-home estimates, financing available and a 10-year parts & labor warranty in the Kansas City metro.',
    icon: Wrench,
    benefit: 'Right-sized systems installed in a day, with a 10-year warranty.',
    headline: 'New AC & Furnace Installation',
    intro:
      'We size every system with a real load calculation — not a guess based on your old unit. You get two or three clear options, a fixed price, and most installs are finished in a single day.',
    signs: [
      'System is 12–15+ years old',
      'Repairs are adding up every season',
      'Uneven temperatures room to room',
      'Still running R-22 refrigerant',
      'Energy bills keep creeping higher',
      'Planning a remodel or addition',
    ],
    includes: [
      'Free in-home estimate with Manual J load calculation',
      'Good / better / best options with fixed pricing',
      'Permits, haul-away and clean install handled',
      '10-year parts & labor warranty',
    ],
    faqs: [
      {
        q: 'How long does installation take?',
        a: 'Most straight swap-outs are done in one day. Full system changes with ductwork may take two.',
      },
      {
        q: 'Do you offer financing?',
        a: 'Yes. Monthly payment options and promotional 0% plans are available with approved credit. See our financing page for details.',
      },
      {
        q: 'Are there rebates available?',
        a: 'Often. We check current utility rebates and federal tax credits for high-efficiency equipment and include them in your quote.',
      },
    ],
  },
  {
    slug: 'heat-pumps',
    name: 'Heat Pumps',
    seoTitle: 'Heat Pump Installation & Repair in Kansas City',
    metaDescription:
      'Efficient heat pump installation and repair in Kansas City and Olathe. Cold-climate models, tax-credit guidance and same-day service.',
    icon: ThermometerSun,
    benefit: 'One system for heating and cooling, often lowering bills.',
    headline: 'Heat Pump Installation & Repair',
    intro:
      'Modern cold-climate heat pumps keep Kansas City homes warm well below freezing, and pair with your furnace as a dual-fuel system for the coldest nights. We install, repair and maintain every major brand.',
    signs: [
      'Heat pump stuck in defrost or icing over',
      'Running constantly without reaching temperature',
      'Auxiliary heat running too often',
      'Interested in lower energy bills',
      'Want to qualify for federal tax credits',
      'Replacing an aging AC anyway',
    ],
    includes: [
      'Cold-climate and dual-fuel system options',
      'Tax-credit and rebate guidance',
      'Thermostat setup tuned for heat pumps',
      '10-year parts & labor warranty on installs',
    ],
    faqs: [
      {
        q: 'Do heat pumps work in Kansas City winters?',
        a: 'Yes. Cold-climate models heat efficiently into single digits, and a dual-fuel setup lets your furnace take over on the coldest days.',
      },
      {
        q: 'Will a heat pump lower my bills?',
        a: 'In most homes, yes — especially if you are replacing an older AC or heating with electric resistance. We will estimate your savings before you buy.',
      },
    ],
  },
  {
    slug: 'maintenance',
    name: 'Maintenance & Tune-Ups',
    seoTitle: 'HVAC Maintenance & Tune-Ups in Kansas City',
    metaDescription:
      'Twice-yearly AC and furnace tune-ups that prevent breakdowns. Join the Comfort Club for priority service and repair discounts in the Kansas City metro.',
    icon: Fan,
    benefit: 'Catch problems early and keep your warranty valid.',
    headline: 'Tune-Ups That Prevent Breakdowns',
    intro:
      'Most no-cool and no-heat calls we run were preventable. A 21-point tune-up each spring and fall keeps your system efficient, protects manufacturer warranties, and puts you first in line when you need us.',
    signs: [
      'No tune-up in the last 12 months',
      'Manufacturer warranty requires annual service',
      'Dusty vents or musty smell at startup',
      'System is louder than it used to be',
      'Planning to sell your home',
      'Want priority service during heat waves',
    ],
    includes: [
      '21-point inspection, cleaning and adjustment',
      'Electrical, refrigerant and safety checks',
      'Written report with photos',
      'Comfort Club members get priority scheduling',
    ],
    faqs: [
      {
        q: 'How often should I service my system?',
        a: 'Twice a year: AC in the spring and furnace in the fall. Heat pumps run year-round, so twice-yearly service matters even more.',
      },
      {
        q: 'What is the Comfort Club?',
        a: 'Our maintenance plan: two tune-ups a year, priority scheduling, no after-hours surcharge and a discount on repairs.',
      },
    ],
  },
  {
    slug: 'indoor-air-quality',
    name: 'Indoor Air Quality',
    seoTitle: 'Indoor Air Quality in Kansas City — Purifiers, Humidifiers & More',
    metaDescription:
      'Breathe easier with whole-home air purifiers, humidifiers, dehumidifiers and filtration from Aether Comfort, serving the Kansas City metro.',
    icon: Wind,
    benefit: 'Cleaner, healthier air for allergies, pets and dry winters.',
    headline: 'Cleaner Air for Your Whole Home',
    intro:
      'Kansas City swings from humid summers to bone-dry winters, with pollen in between. Whole-home purification, humidity control and better filtration solve the problems a portable unit can’t.',
    signs: [
      'Allergies are worse indoors',
      'Dry skin, static shocks or cracking wood floors',
      'Musty smell or visible condensation',
      'Dust builds up fast after cleaning',
      'Pets or smokers in the home',
      'Someone in the home has asthma',
    ],
    includes: [
      'Free indoor air assessment',
      'Whole-home purifiers and UV lights',
      'Humidifiers and dehumidifiers',
      'High-MERV media filtration',
    ],
    faqs: [
      {
        q: 'Do whole-home air purifiers really work?',
        a: 'Yes — they clean the air in every room your system reaches, which is far more than a portable purifier can cover.',
      },
      {
        q: 'Will a better filter hurt my airflow?',
        a: 'It can if it is the wrong one. We match filtration to your blower so you get cleaner air without straining the system.',
      },
    ],
  },
]

export function getService(slug: string) {
  return services.find((s) => s.slug === slug)
}
