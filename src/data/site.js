export const site = {
  name: 'Ganesh Chain Machine',
  legalName: 'Ganesh Chain Machine',
  tagline: 'All Gold Jewellery Chain Making Machine',
  phone: '+91 97694 94017',
  phoneHref: 'tel:+919769494017',
  phoneDisplay: '+91 97694 94017',
  altPhone: '+91 81260 91120',
  altPhoneHref: 'tel:+918126091120',
  contactPerson: 'Mukesh Sharma',
  contactPersonRole: 'CMD',
  contactPerson2: 'Sachin Sharma',
  contactPerson2Role: 'Co-Founder',
  whatsapp: '919769494017',
  email: 'ganeshchainmachine@gmail.com',
  salesEmail: 'ganeshchainmachine@gmail.com',
  address: 'Plot No. 4, Shankerpuri, Near Tedi Bagiya, Mauja Naraich, Agra, Uttar Pradesh, India',
  shortAddress: 'Shankerpuri, Naraich, Agra, Uttar Pradesh',
  hours: 'Mon - Sat: 9:00 AM - 7:00 PM',
  sunday: 'Sunday: By Appointment',
  gst: 'Available on Request',
  founded: 2005,
  mapEmbed:
    'https://www.google.com/maps?q=Shankerpuri,+Naraich,+Agra,+Uttar+Pradesh,+India&output=embed',
  mapLink:
    'https://www.google.com/maps?q=Shankerpuri,+Naraich,+Agra,+Uttar+Pradesh,+India',
  socials: {
    facebook: '#',
    instagram: '#',
    linkedin: '#',
    youtube: '#',
  },
}

export const waLink = (message) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`

export const defaultWaMessage =
  'Hello Ganesh Chain Machine, I am interested in your gold jewellery chain making machines. Please share details and pricing.'

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export const stats = [
  { value: '15+', label: 'Years of Experience' },
  { value: '500+', label: 'Machines Delivered' },
  { value: '50+', label: 'Machine Models' },
  { value: '24/7', label: 'Service Support' },
]

export const certifications = [
  'Quality Tested Machines',
  'Made in India',
  'Trusted by Jewellers',
  'After-Sales Support',
  'Custom Solutions',
]
