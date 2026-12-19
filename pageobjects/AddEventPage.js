const { test, browser, expect } = require("@playwright/test")
const {futureDateValue}=require("../utils/function.js")
class AddEventPage {

    constructor(page) {

        this.page = page
        this.emailid = page.locator("#user-email-display")
        this.admin = page.locator("//button[text()='Admin']")
        this.mgevent = page.locator("a.items-center")
        this.newevent = page.locator("//h2[text()='+ New Event']")
        this.eventtitle = page.getByPlaceholder("Event title")
        this.category = page.locator("#category")
        this.city = page.locator("#city")
        this.venue = page.getByPlaceholder("Venue name & address")
        this.date = page.locator("//input[@id='event-date-&-time']")
        this.price = page.locator("[id='price-($)']")
        this.numofseat = page.locator("#total-seats")
        this.addeventbtn = page.locator("[id='add-event-btn']")


    }


    async addEventFunction(username, EVENT_TITLE) {

        const loginid = await this.emailid.textContent()
        console.log(loginid)
        await expect(await this.emailid.textContent()).toBe(username)
        await this.admin.click()
        await this.mgevent.filter({ hasText: "Manage Events" }).click()
        await expect(this.newevent).toBeVisible()
        await this.eventtitle.fill(EVENT_TITLE)

        await this.category.selectOption({ label: 'Festival' })
        await this.city.fill("Chennai")
        await this.venue.fill("BSR Mall,RoofTop Restro")
        await this.date.fill(futureDateValue())
        await this.price.fill("1000")
        await this.numofseat.fill("250")
        await this.addeventbtn.click()
        await expect(await this.page.locator("//table//tbody//tr").filter({ hasText: 'Girls' })).toBeVisible()
    }
}
module.exports = { AddEventPage }