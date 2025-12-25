import { test, expect } from "@playwright/test"

test.describe('Practice automation tests', async () => {

    test.beforeEach('Page setup', async ({page}) => {
        await page.goto('https://practicetestautomation.com/')
    })

    test('User can login with valid credentials', async ({page}) => {

        await page.click('#menu-item-20')
        await expect(page).toHaveURL('https://practicetestautomation.com/practice/')
        await page.click('text=Test Login Page')
        await expect(page).toHaveURL('https://practicetestautomation.com/practice-test-login/')
        await page.fill('#username', 'student')
        await page.fill('#password', 'Password123')
        await page.click('#submit')
        await expect(page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/')
        const logOutButton = page.locator('text = Log out')
        await expect(logOutButton).toBeVisible
    })


})