const { test, browser, expect } = require("@playwright/test")

test.skip('Register', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage()

    await page.goto("https://eventhub.rahulshettyacademy.com/login")
    console.log(await page.title())

    await page.getByText("Register").click()
    await page.getByPlaceholder("you@email.com").fill("sivagowthi@gmail.com")
    await page.locator("#register-password").fill("Abcd@1234")
    await page.getByPlaceholder("Repeat your password").fill("Abcd@1234")
    // await page.locator("//button[@id='register-btn']").click()
    await page.getByRole("button", { type: 'submit' }).click()

    const loginid = await page.locator("#user-email-display").textContent()
    console.log(loginid)
    await expect(await page.locator("#user-email-display")).toBeVisible()
})


test("Login", async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage()

    await page.goto("https://eventhub.rahulshettyacademy.com/login")
    await page.getByPlaceholder("you@email.com").fill("sivagowthi@gmail.com")
    await page.locator("#password").fill("Abcd@1234")
    await page.locator("#login-btn").click()
    const loginid = await page.locator("#user-email-display").textContent()
    console.log(loginid)
    await expect(await page.locator("#user-email-display")).toBeVisible()


})

//npx playwright test RegisterLoginPage.spec.js