import { test, expect, Page } from '@playwright/test'

test.describe('CMS', () => {
  let page: Page

  test.beforeAll(async ({ browser }, testInfo) => {
    const context = await browser.newContext()
    page = await context.newPage()
  })

  test('serves the CMS from the admin path', async ({ page }) => {
    await page.goto('http://localhost:3000/admin')

    await expect(page).toHaveURL(/\/admin\/(create-first-user|login)$/)
  })
})
