import {test, expect} from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:4200/')
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
})

test('Locating parent elements', async ({ page }) => {
    await page.locator('nb-card', { hasText: "Using the Grid" }).getByRole('textbox', { name: "Email" }).click()
    await page.locator('nb-card', { has: page.locator('#inputEmail') }).getByRole('textbox', { name: "Email" }).click()
    
    await page.locator('nb-card').filter({ hasText: "Basic form" }).getByRole('textbox', { name: "Email" }).click()
    await page.locator('nb-card').filter({ has: page.locator('.status-danger')}).getByRole('textbox', { name: "Password" }).click()

    await page.locator('nb-card').filter({ has: page.locator('nb-checkbox')}).filter({ hasText: "Sign in" }).getByRole('textbox', { name: "Email" }).click()

    await page.locator(':text-is("Using the Grid")').locator('..').getByRole('textbox', { name: "Email" }).click()
})

test('Reusing the locators', async ({ page }) => {

    // you can also reuse the locators by storing them in variables. This will allow you to avoid repeating the same locator multiple times, and it will also make your code more readable and maintainable.

    const basicForm = page.locator('nb-card').filter({ hasText: "Basic form" })
    const emailField = basicForm.getByRole('textbox', { name: "Email" })
    const passwordField = basicForm.getByRole('textbox', { name: "Password" })
    const signInButton = basicForm.getByRole('button')
    const checkbox = basicForm.locator('nb-checkbox')

    await emailField.fill('test@test.com')
    await passwordField.fill('Welcome123')
    await checkbox.click()
    await signInButton.click()

    await expect(emailField).toHaveValue('test@test.com')
})