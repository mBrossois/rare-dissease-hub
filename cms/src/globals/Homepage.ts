import type { GlobalConfig } from 'payload'

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'header',
      type: 'relationship',
      relationTo: 'header',
      required: true,
    },
  ],
}
