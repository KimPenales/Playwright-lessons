import {test} from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:4200/')
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
})

test('Locating child elements', async ({ page }) => {
    await page.locator('nb-card nb-radio :text-is("Option 1")').click()
    await page.locator('nb-card').locator('nb-radio').locator(':text-is("Option 2")').click()

    await page.locator('nb-card').getByRole('button', { name: "Sign in" }).first().click()

    await page.locator('nb-card').nth(3).getByRole('button').click()

    //try to avoid nth and first() approach because the order of elements can change and it will cause the test to fail. 
    // Use them only when there is no other way to locate the element.
    //its better to use getByRole, getByText, getByLabel, getByPlaceholder, getByTestId, getByTitle locators because they 
    //are more user facing and they will not change if the order of elements changes.
})