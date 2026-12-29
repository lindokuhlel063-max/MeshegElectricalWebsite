'use server'

import config from '@payload-config'
import { getPayload } from 'payload'
import { headers } from 'next/headers'
import { phonePattern, serviceOptions } from '@/lib/electrical'

type Result = { success: boolean; message: string; values?: Record<string, string> }

export async function submitQuote(_previous: Result, form: FormData): Promise<Result> {
  const read = (key: string) => {
    const value = form.get(key)
    return typeof value === 'string' ? value.trim() : ''
  }
  const values = { name: read('name'), phone: read('phone'), email: read('email'), service: read('service'), message: read('message') }
  const error = (message: string) => ({ success: false, message, values })
  if (read('website')) return { success: false, message: 'Could not submit the request. Please call or WhatsApp us.' }
  if (!values.name || values.name.length > 100) return error('Enter your name (up to 100 characters).')
  if (!phonePattern.test(values.phone)) return error('Enter a valid phone number.')
  if (values.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) return error('Enter a valid email address.')
  const service = serviceOptions.find((option) => option === values.service)
  if (!service) return error('Select a service category.')
  if (!values.message || values.message.length > 2000) return error('Enter a message (up to 2,000 characters).')
  try {
    const payload = await getPayload({ config })
    const { user } = await payload.auth({ headers: await headers() })
    await payload.create({ collection: 'quote-requests', data: { ...values, service }, overrideAccess: false, user, context: { websiteQuote: true }, depth: 0 })
    return { success: true, message: 'Thank you. Your quote request has been received.' }
  } catch {
    return error('We couldn’t save your request right now. Please retry, call or send us a WhatsApp message.')
  }
}
