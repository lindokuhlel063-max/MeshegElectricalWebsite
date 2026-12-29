'use client'

import Image from 'next/image'
import { useActionState, useEffect, useRef, useState } from 'react'
import { nav, serviceOptions } from '@/lib/electrical'
import { submitQuote } from './quote-action'
import { Icon } from './icons'

const input = 'mt-1.5 block min-h-12 w-full rounded-md border border-[#adbcd0] bg-white px-3 py-2 text-sm text-ink placeholder:text-steel'

export function Photo({ src, alt, className, eager }: { src: string; alt: string; className: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <span role="img" aria-label={`${alt} (image unavailable)`} className="absolute inset-0 grid place-items-center bg-[#152b48] text-[#b8cbe9]"><Icon name="bolt" className="size-12" /></span>
  return <Image src={src} alt={alt} fill sizes={eager ? '100vw' : '(min-width: 1024px) 48vw, 100vw'} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} className={className} onError={() => setFailed(true)} />
}

export function MobileNav() {
  const menu = useRef<HTMLDetailsElement>(null)
  const button = useRef<HTMLElement>(null)
  return <details ref={menu} className="lg:hidden" onKeyDown={(event) => {
    if (event.key === 'Escape' && menu.current?.open) {
      menu.current.open = false
      button.current?.focus()
    }
  }}>
    <summary ref={button} aria-label="Navigation menu" className="grid size-11 cursor-pointer list-none place-items-center rounded-md border border-slate-300 [&::-webkit-details-marker]:hidden"><Icon name="menu" /></summary>
    <nav aria-label="Mobile navigation" className="absolute inset-x-0 top-full grid max-h-[70dvh] gap-1 overflow-auto border-t border-slate-200 bg-white px-5 py-3 shadow-lg">
      {[...nav, ['Get a quote', 'contact']].map(([label, id]) => <a key={label} href={`#${id}`} className="flex min-h-11 items-center rounded px-2 text-sm font-extrabold hover:bg-frost" onClick={() => {
        if (menu.current) menu.current.open = false
        const destination = document.getElementById(id)
        destination?.setAttribute('tabindex', '-1')
        destination?.focus({ preventScroll: true })
      }}>{label}</a>)}
    </nav>
  </details>
}

export function ServiceQuote({ service }: { service: string }) {
  return <a href="#contact" className="mt-2 inline-flex min-h-11 items-center gap-2 self-start text-sm font-extrabold text-electric hover:underline" aria-label={`Request a quote for ${service.toLowerCase()}`} onClick={() => window.dispatchEvent(new CustomEvent('quote-service', { detail: service }))}>Request a Quote <Icon name="arrow" className="size-4" /></a>
}

export function QuoteForm() {
  const [state, action, pending] = useActionState(submitQuote, { success: false, message: '' })
  const [service, setService] = useState('')
  const [dismissed, setDismissed] = useState(false)
  const result = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    const selectService = (event: Event) => {
      setService((event as CustomEvent<string>).detail)
      setDismissed(true)
    }
    window.addEventListener('quote-service', selectService)
    return () => window.removeEventListener('quote-service', selectService)
  }, [])
  useEffect(() => {
    if (state.message && !dismissed) result.current?.focus({ preventScroll: true })
  }, [state, dismissed])
  useEffect(() => {
    setDismissed(false)
  }, [state])

  return <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_6px_28px_#0b16280c] sm:p-8">
    <h3 className="font-display text-2xl font-bold tracking-tight">Request a Quote</h3>
    {(!state.success || dismissed) && <form action={action} className="mt-5 space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-bold">Name<input className={input} name="name" autoComplete="name" required maxLength={100} placeholder="Your full name" defaultValue={state.values?.name} /></label>
        <label className="block text-sm font-bold">Phone Number<input className={input} name="phone" type="tel" autoComplete="tel" required maxLength={31} placeholder="Your contact number" defaultValue={state.values?.phone} /></label>
      </div>
      <label className="block text-sm font-bold">Email Address<input className={input} name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" defaultValue={state.values?.email} /></label>
      <label className="block text-sm font-bold">Service Required<select className={input} name="service" value={service} onChange={(event) => setService(event.target.value)} required><option value="" disabled>Select a service</option>{serviceOptions.map((option) => <option key={option}>{option}</option>)}</select></label>
      <label className="block text-sm font-bold">Message<textarea className={`${input} min-h-24 resize-y`} name="message" required maxLength={2000} placeholder="Tell us a bit about your project…" defaultValue={state.values?.message} /></label>
      <div hidden><label>Leave blank<input name="website" autoComplete="off" tabIndex={-1} /></label></div>
      <p className="text-sm leading-6 text-steel">We’ll use these details to respond to your enquiry.</p>
      <button type="submit" disabled={pending} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-electric px-4 text-sm font-extrabold text-white transition-colors hover:bg-[#1045c4] disabled:cursor-wait disabled:bg-[#365b9c]">{pending ? 'Submitting…' : 'Request a Quote'} <Icon name="arrow" className="size-4" /></button>
    </form>}
    {state.message && !dismissed && <p ref={result} tabIndex={-1} role={state.success ? 'status' : 'alert'} className={`mt-4 rounded-md px-4 py-3 text-sm font-bold ${state.success ? 'bg-emerald-50 text-emerald-900' : 'bg-red-50 text-red-900'}`}>{state.message}</p>}
    {state.success && !dismissed && <button type="button" className="mt-2 min-h-11 text-sm font-extrabold text-electric hover:underline" onClick={() => { setService(''); setDismissed(true) }}>Send another request</button>}
  </div>
}
