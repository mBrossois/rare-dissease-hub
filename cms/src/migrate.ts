import 'dotenv/config'

import { getPayload, type Migration } from 'payload'

import config from './payload.config'
import { migrations } from './migrations'

process.env.PAYLOAD_MIGRATING = 'true'

const payload = await getPayload({ config })

try {
  if (migrations.length > 0) {
    const existingSchema = await payload.db.drizzle.$client.execute(
      "SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'payload_migrations'",
    )

    if (existingSchema.rows.length > 0) {
      await payload.delete({
        collection: 'payload-migrations',
        where: { batch: { equals: -1 } },
      })
    }
  }

  await payload.db.migrate({ migrations: migrations as Migration[] })
} finally {
  await payload.destroy()
}
