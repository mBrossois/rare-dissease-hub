import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'

export const DiseaseCategories: CollectionConfig = {
  slug: 'disease-categories',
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
      name: 'diseases',
      type: 'relationship',
      relationTo: 'diseases',
      hasMany: true,
    },
  ],
}
