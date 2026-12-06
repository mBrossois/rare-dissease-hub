import * as migration_20261205_213548_preserve_author_global from './20261205_213548_preserve_author_global'
import * as migration_20261206_120153_add_disease_categories from './20261206_120153_add_disease_categories'
import type { DatabaseAdapter } from 'payload'

export const migrations: NonNullable<DatabaseAdapter['prodMigrations']> = [
  {
    up: migration_20261205_213548_preserve_author_global.up,
    down: migration_20261205_213548_preserve_author_global.down,
    name: '20261205_213548_preserve_author_global',
  },
  {
    up: migration_20261206_120153_add_disease_categories.up,
    down: migration_20261206_120153_add_disease_categories.down,
    name: '20261206_120153_add_disease_categories',
  },
]
