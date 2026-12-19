const { test, browser, expect } = require("@playwright/test")
class BookEventPage {

    constructor(page) {

        this.page = page
        this.eventlink = page.locator("#nav-events")
        this.eventext = page.locator("//h1")
        this.eventcard = page.locator("[data-testid='event-card'] h3")
        this.eventlist = page.locator("[data-testid='event-card']")
        this.tktbtn = page.locator("//button[text()='+']")
        this.tktcount = page.locator("#ticket-count")

        this.customername = page.locator("#customerName")
        this.customermail = page.locator("//input[@id='customer-email']")
        this.phone = page.locator("#phone")
        this.confirmbooking = page.locator("#confirm-booking")

        this.confirmmsg = page.locator(".text-center h3")
        this.bookingref = page.locator(".booking-ref")
        this.bookinglink = page.locator("[data-testid='nav-bookings']")

    }


    async veryAddedEventFunction(EVENT_TITLE) {

          let seatdetail = 0
    let seatNumBeforeBook = 0
    let seatNumAfterBook = 0


        await this.eventlink.click()
        console.log(await this.eventext.textContent())
        await expect(await this.eventext).toBeVisible()
        await this.eventcard.first().waitFor()
        const count = await this.eventcard.count()
        console.log("Eventcard Count is:" + count)
        const eventlist = await this.eventlist
        for (let i = 0; i < count; i++) {
            const event = await eventlist.nth(i)
            const eventname = await event.locator("h3").textContent()
            console.log(eventname)

            if (eventname.includes(EVENT_TITLE)) {
                seatdetail = await event.locator("div span.text-emerald-600").textContent()
                seatNumBeforeBook = parseInt(seatdetail.split(" ")[0])
                console.log(seatNumBeforeBook)
                console.log(typeof seatNumBeforeBook)
                await event.locator("a[data-testid='book-now-btn']").click()
                break;
            }
        }
        return seatNumBeforeBook

    }


    async bookEventFunction() {

        await expect(await this.page.locator("//h2")).toBeVisible()
        const tktbtn = await this.tktbtn
        for (let i = 0; i < 1; i++) {
            await tktbtn.click()
        }
        const tktcount = await this.tktcount.textContent()
        console.log("TicketCount is:" + tktcount)
        await this.customername.fill("Sivasri")
        await this.customermail.fill("sample@gmail.com")
        await this.phone.fill("9876543210")
        await this.confirmbooking.click()
        return tktcount


    }

    async bookingConfirmmsgFunction(BASIC_URL) {

        const confirmmsg = await this.confirmmsg.textContent();
        console.log(confirmmsg)
        await expect(await this.confirmmsg).toHaveText(confirmmsg)

        const bookingref = await this.bookingref.textContent()
        console.log("Your Booking Reference is :" + bookingref)
        await expect(await this.bookingref.textContent()).toBe(bookingref)

        await this.bookinglink.click()
        await expect(this.page).toHaveURL(`${BASIC_URL}/bookings`)

        return bookingref


    }
}

module.exports={BookEventPage}