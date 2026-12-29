export interface ServiceArea {
  slug: string
  city: string
  state: 'KS' | 'MO'
  /** Short local note for the area page */
  blurb: string
  zips: string[]
  /** Approximate response time from our Olathe shop */
  eta: string
}

export const serviceAreas: ServiceArea[] = [
  { slug: 'olathe-ks', city: 'Olathe', state: 'KS', eta: '30–60 min', zips: ['66061', '66062', '66063'], blurb: 'Our home base. From the older homes near downtown Olathe to newer builds out by Cedar Creek, we are usually minutes away.' },
  { slug: 'overland-park-ks', city: 'Overland Park', state: 'KS', eta: '30–60 min', zips: ['66204', '66210', '66212', '66213', '66221', '66223'], blurb: 'From established neighborhoods north of I-435 to the newer homes in south OP, we service every system type Overland Park homes run.' },
  { slug: 'kansas-city-mo', city: 'Kansas City', state: 'MO', eta: '45–90 min', zips: ['64111', '64113', '64114', '64131', '64151'], blurb: 'Brookside, Waldo, the Northland and everywhere between — including the older homes with boilers and tricky ductwork.' },
  { slug: 'kansas-city-ks', city: 'Kansas City', state: 'KS', eta: '45–90 min', zips: ['66102', '66104', '66106', '66109', '66111'], blurb: 'Same-day heating and cooling service across Wyandotte County, from Rosedale to western KCK.' },
  { slug: 'lenexa-ks', city: 'Lenexa', state: 'KS', eta: '30–60 min', zips: ['66215', '66219', '66220', '66227'], blurb: 'Fast response across Lenexa, from Old Town to the new developments along K-10.' },
  { slug: 'shawnee-ks', city: 'Shawnee', state: 'KS', eta: '30–75 min', zips: ['66203', '66216', '66217', '66218', '66226'], blurb: 'Heating, cooling and air quality service throughout Shawnee and western Johnson County.' },
  { slug: 'leawood-ks', city: 'Leawood', state: 'KS', eta: '30–60 min', zips: ['66206', '66209', '66211', '66224'], blurb: 'High-efficiency systems, zoning and whole-home air quality for Leawood’s larger homes.' },
  { slug: 'lees-summit-mo', city: 'Lee’s Summit', state: 'MO', eta: '60–90 min', zips: ['64063', '64064', '64081', '64082', '64086'], blurb: 'Full-service heating and cooling across Lee’s Summit, from downtown to Lakewood.' },
  { slug: 'prairie-village-ks', city: 'Prairie Village', state: 'KS', eta: '30–60 min', zips: ['66207', '66208'], blurb: 'Specialists in the mid-century homes of Prairie Village, where older ductwork and tight mechanical rooms are the norm.' },
  { slug: 'gardner-ks', city: 'Gardner', state: 'KS', eta: '30–60 min', zips: ['66030'], blurb: 'Quick service to Gardner and Edgerton, just down I-35 from our Olathe shop.' },
  { slug: 'independence-mo', city: 'Independence', state: 'MO', eta: '60–90 min', zips: ['64050', '64055', '64056', '64057'], blurb: 'Furnace, AC and heat pump service throughout Independence and eastern Jackson County.' },
  { slug: 'blue-springs-mo', city: 'Blue Springs', state: 'MO', eta: '60–90 min', zips: ['64014', '64015'], blurb: 'Same-day repairs and new installs across Blue Springs.' },
]

export function getArea(slug: string) {
  return serviceAreas.find((a) => a.slug === slug)
}

export const areaLabel = (a: ServiceArea) => `${a.city}, ${a.state}`
