export const site = {
  name: 'Mercury Travels',
  shortName: 'Mercury',
  whatsappNumber: '919876543210',
  phoneDisplay: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  email: 'hello@mercurytravels.in',
  address: 'Court Road, Nagercoil, Kanyakumari District, Tamil Nadu 629001',
  hours: 'Mon – Sun · 9:00 AM – 8:30 PM IST',
} as const

export function formatINR(amount: number) {
  return `₹${amount.toLocaleString('en-IN')}`
}

export function whatsappUrl(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export type HeroDestination = {
  id: string
  name: string
  region: string
  blurb: string
  image: string
  duration: string
  price: number
  bestSeason: string
  style: string
  href: string
  glow: string
}

export const HERO_DESTINATIONS: HeroDestination[] = [
  {
    id: 'kanyakumari',
    name: 'Kanyakumari',
    region: 'Tamil Nadu · India',
    blurb:
      'Where three seas meet at India’s last sunrise. A rock memorial offshore, a glass bridge over the water, a wooden palace inland and fort walls above the ocean — all in one long weekend.',
    image: '/images/hero-kanyakumari.webp',
    duration: '2N / 3D',
    price: 6499,
    bestSeason: 'Oct – Mar',
    style: 'Coastal & Heritage',
    href: '#itinerary',
    glow: 'rgba(232,155,60,0.22)',
  },
  {
    id: 'ooty',
    name: 'Ooty & Nilgiris',
    region: 'Nilgiri Hills',
    blurb:
      'Mist rolling over emerald tea slopes, a heritage toy train through the hills and cool mountain air at 2,200 metres. The hill-country escape your camera has been waiting for.',
    image: '/images/hero-ooty.webp',
    duration: '3N / 4D',
    price: 10499,
    bestSeason: 'Year-round',
    style: 'Hill Retreat',
    href: '#package-tn-ooty',
    glow: 'rgba(72,160,115,0.22)',
  },
  {
    id: 'rameswaram',
    name: 'Rameswaram',
    region: 'Tamil Nadu · India',
    blurb:
      'Drive the Pamban bridge over turquoise water, walk the road to Dhanushkodi and trace temple corridors older than maps. A pilgrimage coast with a road-trip soul.',
    image: '/images/hero-rameswaram.webp',
    duration: '4N / 5D',
    price: 14299,
    bestSeason: 'Oct – Apr',
    style: 'Pilgrimage & Coast',
    href: '#package-tn-rameswaram',
    glow: 'rgba(56,178,172,0.24)',
  },
  {
    id: 'bali',
    name: 'Bali',
    region: 'Indonesia',
    blurb:
      'Private pool villas in Ubud, cliff temples at Uluwatu and turquoise coves in Nusa Penida — planned end to end for honeymooners, with the candlelight dinner already booked.',
    image: '/images/hero-bali.webp',
    duration: '5N / 6D',
    price: 52999,
    bestSeason: 'Apr – Oct',
    style: 'Honeymoon Villa',
    href: '#package-intl-bali',
    glow: 'rgba(235,140,80,0.22)',
  },
  {
    id: 'dubai',
    name: 'Dubai',
    region: 'Arabian Gulf',
    blurb:
      'Burj Khalifa sunsets, red-dune safaris at dusk and a dhow cruise along the Marina. Big-city glamour with visa assistance and transfers handled before you land.',
    image: '/images/hero-dubai.webp',
    duration: '4N / 5D',
    price: 44999,
    bestSeason: 'Nov – Mar',
    style: 'Skyline & Desert',
    href: '#package-intl-dubai',
    glow: 'rgba(232,165,68,0.24)',
  },
]

export const TRUST_STATS = [
  { value: '4.7/5', label: 'Average rating from 570+ traveller reviews' },
  { value: '5', label: 'Pickup hubs across Tamil Nadu' },
  { value: '24/7', label: 'WhatsApp trip concierge on call' },
  { value: '8', label: 'Hand-built routes, zero hidden fees' },
]

export const FLAGSHIP = {
  title: 'Kanyakumari Complete Heritage & Coast',
  duration: '2N / 3D',
  stay: '2 nights · private cab',
  price: 6499,
  urgency: '15 Jan · 4 slots left',
  image: '/images/hero-kanyakumari.webp',
  highlights: ['Vivekananda Rock', 'Glass Bridge', 'Padmanabhapuram Palace', 'Mathoor Aqueduct'],
  days: [
    {
      number: '01',
      kicker: 'Arrival & coastal landmarks',
      title: 'Three seas, one sunset',
      points: [
        'Private pickup from Nagercoil, Tirunelveli, Madurai, Coimbatore or Chennai.',
        'Check in and freshen up at your chosen Kanyakumari stay.',
        'Ferry to Vivekananda Rock Memorial and walk India’s first coastal Glass Bridge.',
        'Sunset at Triveni Sangam, then an unhurried evening on the promenade.',
      ],
    },
    {
      number: '02',
      kicker: 'Royal heritage & Western Ghats',
      title: 'Palace, aqueduct & falls',
      points: [
        'Morning guided visit to Padmanabhapuram Palace — Asia’s largest wooden palace.',
        'Walk the elevated Mathoor Aqueduct above lush valley plantations.',
        'Refresh at Thiruparappu Falls with optional coracle boating.',
        'Return to Kanyakumari for an overnight stay by the sea.',
      ],
    },
    {
      number: '03',
      kicker: 'Sunrise fort & departure',
      title: 'Vattakottai Fort & farewell',
      points: [
        'Optional sunrise from your window, with breakfast overlooking the ocean.',
        'Explore Vattakottai Fort and its sweeping sea-and-hill views.',
        'Souvenir stop for palm jaggery, spices and seashell crafts.',
        'Comfortable drop-off back at your chosen Tamil Nadu hub.',
      ],
    },
  ],
  inclusions: [
    '2 nights in verified stays — Standard, Deluxe or Luxury tier.',
    'Daily breakfast at the hotel on Day 2 and Day 3.',
    'Dedicated AC private vehicle with an experienced local chauffeur.',
    'Fuel, tolls, state permits, parking and driver allowance.',
    '24/7 WhatsApp concierge support for the whole journey.',
  ],
  exclusions: [
    'Monument, ferry and Glass Bridge entry tickets, paid at the counter.',
    'Lunches, dinners, snacks and beverages.',
    'Optional water activities, coracle ride and camera fees.',
    'GST (5%), tips and travel insurance.',
  ],
} as const

export const PICKUP_HUBS = [
  { label: 'Nagercoil', note: 'Included', addOn: 0 },
  { label: 'Tirunelveli', note: '+₹700 / person', addOn: 700 },
  { label: 'Madurai', note: '+₹1,600 / person', addOn: 1600 },
  { label: 'Coimbatore', note: '+₹2,800 / person', addOn: 2800 },
  { label: 'Chennai', note: '+₹3,900 / person', addOn: 3900 },
] as const

export const STAY_TIERS = [
  { label: 'Standard — 3★ clean stay', short: 'Standard · 3★', price: 6499 },
  { label: 'Deluxe — 4★ sea-view', short: 'Deluxe · 4★', price: 8999 },
  { label: 'Luxury — 5★ resort', short: 'Luxury · 5★', price: 12499 },
] as const

export const GROUP_SIZES = [
  { travelers: 2, vehicle: 'Private sedan' },
  { travelers: 4, vehicle: 'Ertiga / Innova' },
  { travelers: 6, vehicle: 'Innova Crysta' },
  { travelers: 8, vehicle: 'Tempo traveller' },
] as const

export const TRAVEL_MONTHS = ['January 2027', 'February 2027', 'March 2027', 'April 2027'] as const

export type PackageCategory = 'Kanyakumari' | 'Tamil Nadu' | 'International' | 'Honeymoon'

export type TourPackage = {
  id: string
  title: string
  shortTitle: string
  category: PackageCategory
  duration: string
  price: number
  urgency: string
  highlights: string[]
  image: string
  days: string[]
}

export const PACKAGES: TourPackage[] = [
  {
    id: 'kk-complete',
    title: 'Kanyakumari Complete Heritage & Coast',
    shortTitle: 'Kanyakumari Complete · 2N/3D',
    category: 'Kanyakumari',
    duration: '2N / 3D',
    price: 6499,
    urgency: '15 Jan · 4 slots left',
    highlights: ['Vivekananda Rock', 'Glass Bridge', 'Padmanabhapuram Palace', 'Mathoor Aqueduct'],
    image: '/images/hero-kanyakumari.webp',
    days: [
      'Day 1: Pickup, Vivekananda Rock ferry, Glass Bridge & Triveni Sangam sunset.',
      'Day 2: Padmanabhapuram Palace, Mathoor Aqueduct & Thiruparappu Falls.',
      'Day 3: Vattakottai Fort sunrise, local crafts stop & return drop-off.',
    ],
  },
  {
    id: 'kk-kovalam',
    title: 'Kanyakumari & Kovalam Weekend',
    shortTitle: 'Kanyakumari & Kovalam · 3N/4D',
    category: 'Kanyakumari',
    duration: '3N / 4D',
    price: 9899,
    urgency: '22 Jan · 6 slots left',
    highlights: ['Glass Bridge', 'Poovar Backwaters', 'Lighthouse Beach', 'Private Sedan'],
    image: '/images/pkg-kovalam.webp',
    days: [
      'Day 1: Kanyakumari coastal landmarks & sunset viewing.',
      'Day 2: Padmanabhapuram Palace & scenic drive to Kovalam.',
      'Day 3: Poovar mangrove backwater boat ride & beach evening.',
      'Day 4: Breakfast & departure transfer.',
    ],
  },
  {
    id: 'tn-ooty',
    title: 'Ooty, Coonoor & Mudumalai Mist',
    shortTitle: 'Ooty & Nilgiris · 3N/4D',
    category: 'Tamil Nadu',
    duration: '3N / 4D',
    price: 10499,
    urgency: '5 Feb · Limited',
    highlights: ['Toy Train', 'Botanical Gardens', 'Tea Estates', 'Safari Option'],
    image: '/images/hero-ooty.webp',
    days: [
      'Day 1: Coimbatore pickup & drive up to Ooty Lake.',
      'Day 2: Doddabetta Peak, Botanical Garden & tea factory visit.',
      'Day 3: Coonoor Sim’s Park, Dolphin’s Nose & heritage rail ride.',
      'Day 4: Mudumalai forest drive & return drop.',
    ],
  },
  {
    id: 'tn-kodai',
    title: 'Kodaikanal & Madurai Temple Trail',
    shortTitle: 'Kodaikanal & Madurai · 3N/4D',
    category: 'Tamil Nadu',
    duration: '3N / 4D',
    price: 9499,
    urgency: '29 Jan · 3 slots left',
    highlights: ['Meenakshi Temple', 'Coaker’s Walk', 'Pillar Rocks', 'Pine Forest'],
    image: '/images/pkg-kodaikanal.webp',
    days: [
      'Day 1: Madurai arrival & Meenakshi Amman Temple darshan.',
      'Day 2: Drive to Kodaikanal, Bryant Park & lake boating.',
      'Day 3: Coaker’s Walk, Pillar Rocks & Pine Forest.',
      'Day 4: Silver Cascade & departure.',
    ],
  },
  {
    id: 'tn-rameswaram',
    title: 'Madurai, Rameswaram & Kanyakumari',
    shortTitle: 'Madurai & Rameswaram · 4N/5D',
    category: 'Tamil Nadu',
    duration: '4N / 5D',
    price: 14299,
    urgency: '12 Feb · 5 slots left',
    highlights: ['Pamban Bridge', 'Dhanushkodi', 'Meenakshi Temple', 'Glass Bridge'],
    image: '/images/hero-rameswaram.webp',
    days: [
      'Day 1: Madurai temple heritage tour.',
      'Day 2: Rameswaram Pamban Bridge & Ramanathaswamy Temple.',
      'Day 3: Dhanushkodi tip excursion & coastal drive to Kanyakumari.',
      'Day 4: Vivekananda Rock, Glass Bridge & Padmanabhapuram Palace.',
      'Day 5: Sunrise & drop-off.',
    ],
  },
  {
    id: 'intl-dubai',
    title: 'Dubai Skyline & Desert Escape',
    shortTitle: 'Dubai Skyline & Desert · 4N/5D',
    category: 'International',
    duration: '4N / 5D',
    price: 44999,
    urgency: '18 Feb · Visa assisted',
    highlights: ['Burj Khalifa', 'Desert Safari', 'Marina Dhow Cruise', '4★ Hotel'],
    image: '/images/hero-dubai.webp',
    days: [
      'Day 1: Arrival & Marina Dhow Cruise dinner.',
      'Day 2: Dubai city tour & Burj Khalifa At The Top.',
      'Day 3: Red Dunes Desert Safari with BBQ dinner.',
      'Day 4: Abu Dhabi Grand Mosque or leisure shopping.',
      'Day 5: Airport transfer.',
    ],
  },
  {
    id: 'intl-bali',
    title: 'Bali Private Pool Villa Honeymoon',
    shortTitle: 'Bali Honeymoon · 5N/6D',
    category: 'Honeymoon',
    duration: '5N / 6D',
    price: 52999,
    urgency: '4 Mar · Early bird',
    highlights: ['Ubud Villa', 'Nusa Penida', 'Sunset Dinner', 'Couple’s Spa'],
    image: '/images/pkg-bali-villa.webp',
    days: [
      'Day 1: Arrival in Bali & private pool villa check-in.',
      'Day 2: Ubud rice terraces, jungle swing & coffee tasting.',
      'Day 3: Nusa Penida West Coast island excursion.',
      'Day 4: Uluwatu cliff temple & Jimbaran candlelight dinner.',
      'Day 5: Balinese couple’s spa & beach leisure.',
      'Day 6: Departure transfer.',
    ],
  },
  {
    id: 'intl-thailand',
    title: 'Phuket & Krabi Island Hopping',
    shortTitle: 'Phuket & Krabi · 5N/6D',
    category: 'International',
    duration: '5N / 6D',
    price: 39999,
    urgency: '25 Feb · 4 slots left',
    highlights: ['Phi Phi Islands', '4-Island Tour', 'Breakfast', 'Transfers'],
    image: '/images/pkg-phuket.webp',
    days: [
      'Day 1: Arrival in Phuket & Patong evening.',
      'Day 2: Phi Phi Island speedboat tour with lunch.',
      'Day 3: Transfer to Krabi & Ao Nang beach.',
      'Day 4: Krabi 4-Island tour & emerald lagoon.',
      'Day 5: Leisure & night market.',
      'Day 6: Airport drop-off.',
    ],
  },
]

export const PACKAGE_CATEGORIES: Array<'All' | PackageCategory> = [
  'All',
  'Kanyakumari',
  'Tamil Nadu',
  'International',
  'Honeymoon',
]

export const REVIEWS = [
  {
    quote:
      'Our Madurai to Kanyakumari trip was spotless. The driver knew the exact timing for the Glass Bridge ferry and Padmanabhapuram Palace without rushing our parents.',
    name: 'Karthik & Meenakshi',
    meta: 'Family of 5 · Madurai',
    trip: 'Kanyakumari 2N/3D',
  },
  {
    quote:
      'Booked our Bali honeymoon straight over WhatsApp. Flights, private pool villa and candlelight dinner were arranged smoothly with zero hidden charges.',
    name: 'Arjun & Divya',
    meta: 'Couple · Chennai',
    trip: 'Bali Honeymoon 5N/6D',
  },
  {
    quote:
      'We wanted a peaceful Kodaikanal and Madurai weekend from Coimbatore. Clean boutique stay, punctual Innova Crysta and instant WhatsApp check-ins every morning.',
    name: 'Prakash Sundaram',
    meta: 'Family of 4 · Coimbatore',
    trip: 'Kodaikanal Escape',
  },
]

export const PROCESS_STEPS = [
  {
    number: '01',
    kicker: 'Share',
    title: 'Tell us your dates & city',
    body: 'Pick a route or message a planner with your pickup hub, group size and budget. No forms, no follow-up calls.',
  },
  {
    number: '02',
    kicker: 'Plan',
    title: 'Get a transparent quote in a day',
    body: 'We tailor stays, vehicle and pace, then send a clear day-by-day plan with one all-in price — zero hidden fees.',
  },
  {
    number: '03',
    kicker: 'Travel',
    title: 'Travel with a local on call',
    body: 'Your chauffeur and trip coordinator stay on WhatsApp from pickup to drop-off, ready for anything in between.',
  },
]
