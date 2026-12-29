import type { Access, CollectionConfig } from 'payload'
import { phonePattern, serviceOptions } from '../lib/electrical'

const staff: Access = ({ req }) => req.user?.collection === 'admins'

export const QuoteRequests: CollectionConfig = {
  slug: 'quote-requests',
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'service', 'email', 'createdAt'] },
  access: {
    create: (args) => args.req.context?.websiteQuote === true || staff(args),
    read: staff,
    update: staff,
    delete: staff,
  },
  fields: [
    { name: 'name', type: 'text', required: true, maxLength: 100 },
    { name: 'phone', type: 'text', required: true, maxLength: 31, validate: (value: unknown) => typeof value === 'string' && phonePattern.test(value) ? true : 'Enter a valid phone number.' },
    { name: 'email', type: 'email', required: true },
    { name: 'service', type: 'select', required: true, options: [...serviceOptions] },
    { name: 'message', type: 'textarea', required: true, maxLength: 2000 },
  ],
}
