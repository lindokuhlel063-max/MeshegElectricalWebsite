import type { Metadata } from 'next'
import { address, areas, business, directions, mapQuery, nav, phone, reviews, services, site, telephone, whatsapp } from '@/lib/electrical'
import { Icon } from './icons'
import { MobileNav, Photo, QuoteForm, ServiceQuote } from './interactions'

const description = 'Looking for an electrician in Kempton Park? Mesheg Electrical provides professional electrical installation services in Ekurhuleni. Call 24 hours or request a quote.'
export const metadata: Metadata = {
  title: 'Electrician in Kempton Park | Mesheg Electrical',
  description,
  alternates: { canonical: site },
  icons: { icon: '/electrical/mark.svg' },
  openGraph: { title: 'Mesheg Electrical | Electrician in Kempton Park', description, url: site, locale: 'en_ZA', type: 'website', images: [`${site}/electrical/hero.webp`] },
}

const shell = 'mx-auto w-full max-w-[1336px] px-5 sm:px-9 lg:px-14'
const section = 'scroll-mt-24 py-16 sm:py-24'
const title = 'font-display text-[2.15rem] font-bold leading-[1.06] tracking-[-0.045em] sm:text-[3.35rem]'
const blueButton = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md bg-electric px-5 py-3 text-sm font-extrabold text-white transition-colors hover:bg-[#1045c4]'
const darkOutline = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md border border-white/45 px-5 py-3 text-sm font-extrabold text-white transition-colors hover:bg-white/15'
const trust = [
  ['star', '4.8/5 Customer Rating', 'Based on 6 Google reviews'],
  ['clock', '24-Hour Availability', 'Open every day'],
  ['shield', 'Professional Service', 'Quality and safety focused'],
  ['pin', 'Based in Kempton Park', 'Serving greater Ekurhuleni'],
]
const strengths = [
  ['clock', 'Available 24 Hours', 'You can reach us any time to discuss your electrical needs.'],
  ['star', 'Customer Satisfaction', 'Proudly rated 4.8 out of 5 based on six Google reviews.'],
  ['tool', 'Professional Service', 'We focus on quality workmanship and dependable service.'],
  ['pin', 'Convenient Location', 'Based in Kempton Park, Gauteng, serving the surrounding area.'],
  ['shield', 'Safety Focused', 'We approach electrical work with attention to safety and professional standards.'],
  ['people', 'Customer Focused', 'We listen to what you need and work with you to find a suitable solution.'],
]

function Kicker({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`mb-4 flex items-center gap-2.5 text-sm font-extrabold uppercase tracking-[0.14em] ${light ? 'text-signal' : 'text-electric'}`}><span aria-hidden="true" className="h-0.5 w-6 bg-current" />{children}</p>
}

function Brand({ light = false }: { light?: boolean }) {
  return <a href="#home" aria-label="Mesheg Electrical home" className={`inline-flex min-h-11 items-center gap-2.5 ${light ? 'text-white' : 'text-ink'}`}>
    <span className="grid size-10 shrink-0 place-items-center rounded-md bg-electric text-white"><Icon name="bolt" className="size-6" fill="currentColor" /></span>
    <span className="leading-none"><span className="block font-display text-[1.42rem] font-bold tracking-[-0.045em]">MESHEG</span><span className={`mt-1 block text-xs font-extrabold tracking-[0.15em] ${light ? 'text-[#bdcde7]' : 'text-steel'}`}>ELECTRICAL (PTY) LTD</span></span>
  </a>
}

export default function HomePage() {
  const schema = {
    '@context': 'https://schema.org', '@type': 'Electrician', name: business, url: site,
    image: `${site}/electrical/hero.webp`, telephone: '+27810533493', description,
    address: { '@type': 'PostalAddress', streetAddress: 'Franhan Place, 1 Numerosa Road', addressLocality: 'Kempton Park', addressRegion: 'Gauteng', postalCode: '1619', addressCountry: 'ZA' },
    areaServed: areas, openingHours: 'Mo-Su 00:00-24:00', hasMap: directions,
  }
  return (
    <div id="home" className="bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <a href="#content" className="figma-bypass-link">Skip to content</a>
      <div className="bg-night text-[#d9e4f5]">
        <div className={`${shell} flex min-h-9 flex-wrap items-center justify-between gap-x-4 text-sm`}>
          <span className="flex items-center gap-2"><Icon name="pin" className="size-4 text-signal" /> Kempton Park, Gauteng</span>
          <div className="flex items-center gap-6"><span className="flex items-center gap-2"><Icon name="clock" className="size-4 text-signal" /> Open 24 hours</span><a href={telephone} className="hidden min-h-11 items-center gap-2 hover:text-white md:inline-flex"><Icon name="phone" className="size-4 text-signal" />{phone}</a></div>
        </div>
      </div>
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white shadow-[0_3px_20px_#0915250a]">
        <div className={`${shell} flex min-h-[74px] items-center justify-between gap-4`}>
          <Brand />
          <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-7">
            {nav.map(([label, id], index) => <a key={id} href={`#${id}`} className={`relative flex min-h-[74px] items-center whitespace-nowrap text-sm font-extrabold hover:text-electric ${index === 0 ? 'text-electric after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-electric' : 'text-ink'}`}>{label}</a>)}
          </nav>
          <div className="flex items-center gap-2"><a href="#contact" className={`${blueButton} hidden whitespace-nowrap sm:inline-flex`}>GET A QUOTE <Icon name="arrow" className="size-4" /></a><MobileNav /></div>
        </div>
      </header>
      <main id="content">
        <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-night text-white">
          <Photo src="/electrical/hero.webp" alt="Electrician in a white hard hat working on an electrical control cabinet" eager className="object-cover object-[66%_49%] lg:object-[50%_46%]" />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,#081321_0%,#081321e8_26%,#08132195_52%,#08132118_100%)] max-sm:bg-[linear-gradient(90deg,#081321f7,#0813219c)]" />
          <div className={`${shell} relative flex min-h-[560px] items-center py-16 sm:min-h-[585px] lg:min-h-[608px]`}>
            <div className="max-w-[725px]">
              <p className="mb-6 inline-flex items-center gap-2 border border-[#7e99c587] bg-[#0b1829c9] px-3 py-2 text-sm font-extrabold uppercase tracking-[0.11em] text-[#e9f1ff]"><Icon name="bolt" className="size-4 text-signal" fill="currentColor" /> Electrical contractors in Kempton Park</p>
              <h1 id="hero-title" className="font-display text-[clamp(2.68rem,6.2vw,5.25rem)] font-bold leading-[0.99] tracking-[-0.055em]">Reliable Electrical<br className="hidden sm:block" /> Solutions.<br /><span className="text-[#79a8ff]">Powering Your World.</span></h1>
              <p className="mt-6 max-w-[550px] text-base leading-7 text-[#e2e9f5]">Professional electrical installation services in Kempton Park and surrounding areas. Mesheg Electrical (Pty) Ltd is committed to delivering dependable electrical solutions with a focus on quality, safety and customer satisfaction.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={telephone} className={`${blueButton} min-h-14`}><Icon name="phone" className="size-4" /> CALL US NOW <span className="whitespace-nowrap">+27 81 053 3493</span></a>
                <a href="#contact" className={`${darkOutline} min-h-14`}>REQUEST A QUOTE <Icon name="arrow" className="size-4" /></a>
              </div>
            </div>
          </div>
        </section>
        <div className="border-b border-slate-200 bg-frost">
          <div className={`${shell} grid grid-cols-2 gap-y-5 py-6 sm:py-8 lg:grid-cols-4`}>
            {trust.map(([icon, label, copy], index) => <div key={label} className={`flex flex-col gap-2.5 sm:flex-row sm:items-center ${index % 2 === 1 ? 'pl-4 sm:pl-6' : ''} ${index > 0 ? 'lg:border-l lg:border-slate-300 lg:pl-6' : ''}`}>
              <span className="grid size-11 shrink-0 place-items-center rounded-md bg-[#e0ebff] text-[#174fbd]"><Icon name={icon} /></span>
              <div><p className="text-sm font-extrabold">{label}</p><p className="mt-1 text-sm text-steel">{copy}</p></div>
            </div>)}
          </div>
        </div>

        <section id="about" className={`${section} ${shell} grid items-center gap-10 lg:grid-cols-2 lg:gap-20`}>
          <div className="relative isolate min-h-[300px] overflow-hidden rounded-xl bg-night sm:min-h-[424px]">
            <Photo src="/electrical/panel-0.webp" alt="Two electricians in hard hats reviewing electrical plans together" className="object-cover object-[center_22%]" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night to-transparent px-6 pb-6 pt-20 text-white"><span className="inline-flex items-center gap-2 text-sm font-extrabold"><Icon name="pin" className="size-4 text-signal" /> Locally based in Kempton Park</span></div>
          </div>
          <div>
            <Kicker>Who we are</Kicker>
            <h2 className={title}>About Mesheg Electrical</h2>
            <div className="mt-6 space-y-4 text-base leading-7 text-steel">
              <p>Mesheg Electrical (Pty) Ltd is an electrical services business based in Kempton Park, Ekurhuleni, South Africa. We provide electrical installation services with a commitment to quality workmanship, dependable service and customer satisfaction.</p>
              <p>Our focus is on providing practical electrical solutions while maintaining professional standards and prioritising electrical safety.</p>
              <p>Whether you require electrical installation assistance or professional electrical services, Mesheg Electrical is ready to assist.</p>
            </div>
            <a href="#services" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-extrabold text-electric hover:underline">Explore our services <Icon name="arrow" className="size-4" /></a>
          </div>
        </section>

        <section id="services" className={`bg-frost ${section}`}>
          <div className={shell}>
            <Kicker>Our services</Kicker>
            <h2 className={title}>Electrical Installation Services</h2>
            <p className="mt-4 max-w-[660px] text-base leading-7 text-steel">Browse the enquiry categories below and tell us what you need. Please confirm the scope and availability of individual services with us before booking.</p>
            <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map(({ name, icon, image, alt, copy }, index) => <article key={name} className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_4px_16px_#0b162807]">
                <div className="relative isolate h-40 overflow-hidden bg-night">
                  <Photo src={`/electrical/panel-${image}.webp`} alt={alt} className={`object-cover transition-transform duration-500 motion-safe:group-hover:scale-105 ${index >= 3 ? 'object-[center_67%]' : 'object-[center_43%]'}`} />
                  <span className="absolute bottom-3 left-5 grid size-10 place-items-center rounded-md bg-white text-electric"><Icon name={icon} /></span>
                </div>
                <div className="flex flex-1 flex-col px-5 pb-4 pt-5">
                  <h3 className="font-display text-[1.35rem] font-bold tracking-tight">{name}</h3>
                  <p className="mt-2 grow text-sm leading-6 text-steel">{copy}</p>
                  <ServiceQuote service={name} />
                </div>
              </article>)}
            </div>
          </div>
        </section>

        <section id="why-us" className={`${section} bg-night text-white`}>
          <div className={shell}>
            <Kicker light>Why choose us</Kicker>
            <h2 className={title}>Why Choose Mesheg Electrical?</h2>
            <div className="mt-9 grid gap-px overflow-hidden rounded-xl border border-[#354864] bg-[#354864] sm:grid-cols-2 lg:grid-cols-3">
              {strengths.map(([icon, name, copy]) => <article key={name} className="bg-[#101f34] p-6 sm:p-8">
                <Icon name={icon} className="mb-4 size-6 text-signal" />
                <h3 className="font-display text-xl font-bold">{name}</h3>
                <p className="mt-2 text-sm leading-6 text-[#c7d5e9]">{copy}</p>
              </article>)}
            </div>
          </div>
        </section>

        <section id="reviews" className={`${section} ${shell}`}>
          <div className="grid gap-6 rounded-xl border border-[#dce6f5] bg-frost p-6 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <Kicker>Customer reviews</Kicker>
              <h2 className={title}>Rated 4.8/5 on Google</h2>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span aria-hidden="true" className="inline-flex gap-1 text-[#9b6300]">{Array.from({ length: 5 }, (_, index) => <Icon key={index} name="star" className="size-5" fill="#f4bf36" />)}</span>
                <span className="text-sm font-bold text-steel">Based on 6 customer reviews</span>
              </div>
            </div>
            <a target="_blank" rel="noopener noreferrer" href={reviews} className={`${blueButton} justify-self-start`}>Read reviews on Google <Icon name="external" className="size-4" /></a>
          </div>
        </section>

        <section id="service-areas" className={`${shell} grid scroll-mt-24 items-center gap-9 pb-16 sm:pb-24 lg:grid-cols-2 lg:gap-14`}>
          <div>
            <Kicker>Where we work</Kicker>
            <h2 className={title}>Electrical Services in Kempton Park and Surrounding Areas</h2>
            <ul className="mt-6 grid grid-cols-2 gap-3">
              {areas.map((area) => <li key={area} className="flex items-center gap-2 text-sm font-bold text-steel"><Icon name="check" className="size-4 text-electric" />{area}</li>)}
            </ul>
          </div>
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-frost">
            <iframe title="Map of the Mesheg Electrical address in Kempton Park" className="block h-[300px] w-full border-0" src={`https://maps.google.com/maps?q=${mapQuery}&z=15&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            <a href={directions} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-between gap-4 bg-white px-5 py-3 text-sm font-extrabold text-electric hover:underline"><span className="flex items-center gap-2"><Icon name="pin" className="size-4" /> Google Maps directions</span><Icon name="external" className="size-4" /></a>
          </div>
        </section>

        <section id="contact" className={`${section} bg-frost`}>
          <div className={`${shell} grid gap-9 lg:grid-cols-[0.8fr_1fr] lg:gap-20`}>
            <div>
              <Kicker>Contact us</Kicker>
              <h2 className={title}>Let’s talk about your electrical project.</h2>
              <p className="mt-4 text-base leading-7 text-steel">Tell us what you need, and we’ll get in touch to discuss the details. For immediate enquiries, call or send us a WhatsApp message.</p>
              <address className="mt-7 space-y-3 text-sm not-italic text-steel">
                <p className="text-base font-extrabold text-ink">{business}</p>
                <p className="flex items-start gap-2"><Icon name="pin" className="size-5 text-electric" />{address}</p>
                <p className="flex items-center gap-2"><Icon name="clock" className="size-5 text-electric" />Open 24 hours</p>
              </address>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={telephone} className={blueButton}><Icon name="phone" className="size-4" /> {phone}</a>
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-md border border-[#2a7061] px-4 text-sm font-extrabold text-[#17584b] transition-colors hover:bg-[#e0f2eb]"><Icon name="chat" /> WhatsApp</a>
              </div>
              <a href={directions} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-extrabold text-electric hover:underline">Get directions <Icon name="external" className="size-4" /></a>
            </div>
            <QuoteForm />
          </div>
        </section>
      </main>
      <footer className="bg-night text-[#c7d5e9]">
        <div className={`${shell} grid gap-9 py-12 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.7fr_1fr]`}>
          <div><Brand light /><p className="mt-4 max-w-[330px] text-sm leading-6">Professional electrical installation services in Kempton Park, with a focus on safety, reliable workmanship and customer satisfaction.</p></div>
          <div><h2 className="font-display text-lg font-bold text-white">Quick links</h2><nav aria-label="Footer navigation" className="mt-2 grid grid-cols-2 gap-x-2">{nav.map(([label, id]) => <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center text-sm hover:text-white hover:underline">{label}</a>)}</nav></div>
          <div><h2 className="font-display text-lg font-bold text-white">Get in touch</h2><p className="mt-4 text-sm leading-6">{address}</p><p className="mt-2 text-sm">Open 24 hours</p><div className="flex flex-wrap gap-x-5"><a className="inline-flex min-h-11 items-center text-sm hover:underline" href={telephone}>{phone}</a><a className="inline-flex min-h-11 items-center text-sm hover:underline" href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp <Icon name="external" className="ml-1 size-4" /></a></div></div>
        </div>
        <div className="border-t border-white/15"><div className={`${shell} flex flex-wrap items-center justify-between gap-x-4 py-2 text-sm`}><p>© {new Date().getFullYear()} {business}. All rights reserved.</p><a href="#home" className="inline-flex min-h-11 items-center gap-1 hover:underline">Back to top <Icon name="external" className="size-4" /></a></div></div>
      </footer>
    </div>
  )
}
