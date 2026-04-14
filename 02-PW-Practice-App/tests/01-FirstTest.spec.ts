import {test} from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:4200/')
})
    
test.describe('test suite 1', () => {
    test.beforeEach(async ({ page }) => {
        await page.getByText('Charts').click()
    })

    test('navigate to Form Layouts page', async ({ page }) => {
        await page.getByText('Form Layouts').click()
    })

    test('navigate to Datepicker page', async ({ page }) => {
        await page.getByText('Datepicker').click()
    })
})

test.describe('test suite 2', () => {
   test.beforeEach(async ({ page }) => {
    await page.getByText('Forms').click()
    })

test('navigate to Form Layouts page', async ({ page }) => {
    await page.getByText('Form Layouts').click()
    })

test('navigate to Datepicker page', async ({ page }) => {
    await page.getByText('Datepicker').click()
    })
})