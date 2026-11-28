export const BRAND = {
  name: 'HESEG PATH',
  tagline: 'YOUR PATH TO SUCCESS',
  phone: '+91 81247 12635',
  phoneHref: 'tel:+918124712635',
  whatsapp: '+91 76391 88856',
  waNumber: '917639188856',
  address: 'Baby Nagar, Velachery, Chennai, Tamil Nadu',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Baby+Nagar+Velachery+Chennai',
}

export const DEFAULT_MESSAGE =
  'Hello HESEG PATH, I would like to enquire about home tuition classes for my child.'

export const waLink = (message = DEFAULT_MESSAGE) =>
  `https://wa.me/${BRAND.waNumber}?text=${encodeURIComponent(message)}`

export const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'classes', label: 'Classes' },
  { id: 'why', label: 'Why Choose Us' },
  { id: 'contact', label: 'Contact' },
]

export const CLASS_LIST = ['6th', '7th', '8th', '9th', '10th']
export const BOARDS = ['Tamil Nadu State Board', 'CBSE']
export const SUBJECTS = ['Mathematics', 'Science', 'Tamil']
