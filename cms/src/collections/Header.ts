import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'

export const Header: CollectionConfig = {
  slug: 'header',
  admin: {
    useAsTitle: 'slug',
  },
  access: {
    read: () => true,
  },
  versions: {
    drafts: true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    slugField(),
    {
      name: 'titleItems',
      type: 'array',
      required: true,
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'subtitle',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'author',
      type: 'group',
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
    },
  ],
}
