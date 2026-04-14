import {test} from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:4200/')
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
})

test('Locating parent elements', async ({ page }) => {
    // await page.locator('nb-card', { hasText: "Using the Grid" }).getByRole('textbox', { name: "Email" }).click()
    // await page.locator('nb-card', { has: page.locator('#inputEmail') }).getByRole('textbox', { name: "Email" }).click()

    // in orcer to find a web element we can use a text filter or a locator filter. The text filter is used to find an element that contains a specific text, while the locator filter is used to find an element that contains another element.
    
    // you can also chain multiple filters together to narrow down your search. For example, you can use a text filter to find a card that contains a specific text, and then use a locator filter to find an element within that card.
    
    // to go level up in the DOM to the parent element, you can use the locator method with the '..' selector. This will allow you to find the parent element of a specific element. For example, you can use the locator method to find a textbox that contains a specific text, and then use the '..' selector to find the parent card that contains that textbox.
    
    await page.locator('nb-card').filter({ hasText: "Using the Grid"}).getByRole('textbox', {name:"Email"}).click()
    await page.locator('nb-card').filter({ has: page.locator('#inputEmail') }).getByRole('textbox', {name:"Email"}).click()

    await page.locator('nb-card').filter({ hasText: "Basic form" }).getByRole('textbox', { name: "Email" }).click()
    await page.locator('nb-card').filter({ has: page.locator('.status-danger')}).getByRole('textbox', { name: "Password" }).click()

    await page.locator('nb-card').filter({ has: page.locator('nb-checkbox')}).filter({ hasText: "Sign in" }).getByRole('textbox', { name: "Email" }).click()

    await page.locator(':text-is("Using the Grid")').locator('..').getByRole('textbox', { name: "Email" }).click()
})