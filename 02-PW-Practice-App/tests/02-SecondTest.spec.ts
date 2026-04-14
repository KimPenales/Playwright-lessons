import {test} from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:4200/')
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
})

test('Locator syntax rules', async ({ page }) => {
    //By Tag name
    await page.locator('input').first().click()

    //By ID
    page.locator('#inputEmail1')

    //By Class value
    page.locator('.shape-rectangle')

    //BY Attribute name and value
    page.locator('[placeholder="Email"]')

    //By Class value (full)
    page.locator('[class="input-full-width size-medium status-basic shape-rectangle nb-transition"]')

    //Combine different locators
    page.locator('input[placeholder="Email"][nbinput]')
    page.locator('input#inputEmail1')

    //By XPath (not recommended because of performance issues)
    page.locator('//*[@id="inputEmail1"]')

    //By partial text match
    page.locator(':text("Using")')

    //By exact text match
    page.locator(':text-is("Using the Grid")')
})