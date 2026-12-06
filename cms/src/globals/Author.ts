import type { GlobalConfig } from 'payload'

export const Author: GlobalConfig = {
  slug: 'author',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'start',
      type: 'text',
      required: true,
    },
    {
      name: 'end',
      type: 'text',
      required: true,
    },
  ],
}
