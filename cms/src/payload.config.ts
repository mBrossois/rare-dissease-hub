import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { seoPlugin } from '@payloadcms/plugin-seo'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Header } from './collections/Header'
import { Diseases } from './collections/Diseases'
import { DiseaseCategories } from './collections/DiseaseCategories'
import { Homepage } from './globals/Homepage'
import { Author } from './globals/Author'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
      importMapFile: path.resolve(dirname, 'app/admin/importMap.js'),
    },
  },
  routes: {
    admin: '/admin',
    api: '/admin/api',
    graphQL: '/admin/api/graphql',
    graphQLPlayground: '/admin/api/graphql-playground',
  },
  collections: [Users, Media, Header, DiseaseCategories, Diseases],
  globals: [Homepage, Author],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URL || '',
    },
    prodMigrations: migrations,
    push: process.env.NODE_ENV === 'test',
  }),
  sharp,
  plugins: [
    seoPlugin({
      globals: ['homepage'],
      uploadsCollection: 'media',
      generateTitle: ({ doc }) => `Rare Disease Hub${doc?.title ? ` — ${doc.title}` : ''}`,
      generateURL: () => process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000',
    }),
  ],
})
