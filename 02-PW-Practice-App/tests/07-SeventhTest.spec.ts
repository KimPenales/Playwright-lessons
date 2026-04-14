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

test('extracting values', async ({ page }) => {
    //single test value
    //the single test value can be extracted using the textContent() method. This method will return the text content of the element, which can be used for assertions or for further processing.
    const basicForm = page.locator('nb-card').filter({ hasText: "Basic form" })
    const buttonText = await basicForm.locator('button').textContent()
    expect(buttonText).toEqual('Submit')

    //all text values
    //the all text values can be extracted using the allTextContents() method. This method will return an array of all the text contents of the elements that match the locator, which can be used for assertions or for further processing.
    const allRadioButtonsLables = await page.locator('nb-radio').allTextContents()
    expect(allRadioButtonsLables).toContain("Option 1")

    //input value
    //the input value can be extracted using the inputValue() method. This method will return the current value of the input element, which can be used for assertions or for further processing.
    const emailField = basicForm.getByRole('textbox', { name: "Email" })
    await emailField.fill('test@test.com')
    const emailValue = await emailField.inputValue()
    expect(emailValue).toEqual('test@test.com')

    //meanwhie, you can also extract the value of an attribute using the getAttribute() method. This method will return the value of the specified attribute, which can be used for assertions or for further processing in the web element. For example, you can use the getAttribute() method to extract the value of the placeholder attribute of an input field, which can be used to verify that the placeholder text is correct.
    const placeholderValue = await emailField.getAttribute('placeholder')
    expect(placeholderValue).toEqual('Email')
})