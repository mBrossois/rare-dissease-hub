import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'

export const Diseases: CollectionConfig = {
  slug: 'diseases',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    slugField(),
    {
      name: 'header',
      type: 'relationship',
      relationTo: 'header',
    },
    {
      name: 'recommendations',
      type: 'upload',
      relationTo: 'media',
      label: 'Recommendations PDF',
      filterOptions: {
        mimeType: { equals: 'application/pdf' },
      },
    },
    {
      name: 'presentations',
      type: 'array',
      fields: [
        {
          name: 'title',
          type: 'text',
        },
        {
          name: 'file',
          type: 'upload',
          label: 'PowerPoint file',
          relationTo: 'media',
          filterOptions: {
            mimeType: {
              in: [
                'application/vnd.ms-powerpoint',
                'application/vnd.openxmlformats-officedocument.presentationml.presentation',
              ],
            },
          },
        },
        {
          name: 'url',
          type: 'text',
          label: 'External URL',
        },
      ],
      validate: (presentations) => {
        const hasInvalidPresentation = presentations?.some((presentation) => {
          const item = presentation as { file?: unknown; url?: string | null }
          return Boolean(item.file) === Boolean(item.url?.trim())
        })

        return hasInvalidPresentation
          ? 'Each presentation must have either a PowerPoint file or a URL, but not both.'
          : true
      },
    },
    {
      name: 'resources',
      type: 'array',
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'url',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
}
