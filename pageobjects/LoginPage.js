const { test, browser, expect } = require("@playwright/test")
class LoginPage {

    constructor(page) {

        this.page = page
        this.username = page.getByPlaceholder("you@email.com")
        this.password = page.locator("#password")
        this.loginbtn = page.locator("#login-btn")


    }


    async goTo(BASE_URL){

         await this.page.goto(`${BASE_URL}/login`)
    }

    async LoginFunction(username,password) {

       
        await this.username.fill(username)
        await this.password.fill(password)
        await this.loginbtn.click()

     

    }
}

module.exports = {LoginPage}