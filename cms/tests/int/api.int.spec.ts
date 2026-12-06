import { getPayload, Payload } from 'payload'
import config from '@/payload.config'

import { describe, it, beforeAll, expect } from 'vitest'

let payload: Payload

describe('API', () => {
  beforeAll(async () => {
    const payloadConfig = await config
    payload = await getPayload({ config: payloadConfig })
  })

  it('fetches users', async () => {
    const users = await payload.find({
      collection: 'users',
    })
    expect(users).toBeDefined()
  })

  it('assigns multiple diseases to a category', async () => {
    const suffix = crypto.randomUUID()
    const firstDisease = await payload.create({
      collection: 'diseases',
      data: { title: 'First test disease', slug: `first-test-disease-${suffix}` },
      draft: false,
    })
    const secondDisease = await payload.create({
      collection: 'diseases',
      data: { title: 'Second test disease', slug: `second-test-disease-${suffix}` },
      draft: false,
    })

    const category = await payload.create({
      collection: 'disease-categories',
      draft: false,
      data: {
        title: 'Genetic disorders',
        slug: `genetic-disorders-${suffix}`,
        diseases: [firstDisease.id, secondDisease.id],
      },
    })

    expect(category.slug).toBe(`genetic-disorders-${suffix}`)
    expect(
      category.diseases?.map((disease) =>
        typeof disease === 'number' ? disease : disease.id,
      ),
    ).toEqual([firstDisease.id, secondDisease.id])
  })
})
