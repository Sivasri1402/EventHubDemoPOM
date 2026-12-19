const{browser}=require("@playwright/test")
const base = require("@playwright/test")


exports.test = base.test.extend({

  authenticatedPage: async ({ browser }, use) => {

        const BASE_URL = "https://eventhub.rahulshettyacademy.com";
        const username = "sivagowthi@gmail.com"
        const password = "Abcd@1234"

        const context = await browser.newContext();
        const page = await context.newPage()

       /* await page.goto(`${BASE_URL}/login`)
        await page.getByPlaceholder("you@email.com").fill(username)
        await page.locator("#password").fill(password)
        await page.locator("#login-btn").ctyplick()
*/
        await use(page)
    },


    testdata: async ({ }, use) => {


       const data = {

            BASE_URL: "https://eventhub.rahulshettyacademy.com",
            username: "sivagowthi@gmail.com",
            password: "Abcd@1234"

        }

        await use(data)
    }

})


