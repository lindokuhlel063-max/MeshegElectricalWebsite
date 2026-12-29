export const business = 'Mesheg Electrical (Pty) Ltd'
export const phone = '+27 81 053 3493'
export const telephone = 'tel:+27810533493'
export const whatsapp = 'https://wa.me/27810533493'
export const address = 'Franhan Place, 1 Numerosa Road, Kempton Park, 1619, South Africa'
export const site = 'https://meshegelectrical.co.za'
export const mapQuery = encodeURIComponent(address)
export const directions = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`
export const reviews = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${business}, Kempton Park`)}`
export const nav = [['Home', 'home'], ['About Us', 'about'], ['Services', 'services'], ['Why Choose Us', 'why-us'], ['Reviews', 'reviews'], ['Contact Us', 'contact']]
export const areas = ['Kempton Park', 'Birchleigh', 'Edleen', 'Glen Marais', 'Esther Park', 'Terenure', 'Spartan', 'Surrounding Ekurhuleni areas']
export const services = [
  { name: 'Electrical installations', icon: 'bolt', image: 1, alt: 'Electrical distribution board with neatly routed conductors', copy: 'Talk to us about electrical installation work for your property.' },
  { name: 'Electrical wiring', icon: 'plug', image: 2, alt: 'Electrician inspecting connections inside an electrical cabinet', copy: 'Tell us about your wiring requirements for a new or existing space.' },
  { name: 'Electrical system installations', icon: 'grid', image: 0, alt: 'Two electricians reviewing electrical installation plans', copy: 'Discuss the layout and electrical needs of your planned installation.' },
  { name: 'Electrical upgrades', icon: 'bolt', image: 0, alt: 'Electrical professionals reviewing plans in a workshop', copy: 'Let us know what you need to change in your existing electrical setup.' },
  { name: 'Electrical troubleshooting', icon: 'search', image: 2, alt: 'Gloved hands using a multimeter at an electrical enclosure', copy: 'Describe the fault or irregularity you need help investigating.' },
  { name: 'Electrical maintenance', icon: 'tool', image: 1, alt: 'Circuit breakers and conductors in an electrical installation', copy: 'Ask about maintenance options for your electrical installation.' },
] as const
export const serviceOptions = [...services.map(({ name }) => name), 'Other / Not sure'] as const
export const phonePattern = /^\+?[0-9][0-9 ().-]{6,29}$/
