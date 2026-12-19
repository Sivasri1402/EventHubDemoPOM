const { test, browser, expect } = require("@playwright/test")
const{BookingEventPage}=require("../pageobjects/BookEventPage")
class BookingPage {

    constructor(page) {

        this.page = page
        this.bookingcard = page.locator("#booking-card")
        this.bookinginfo = page.locator("#booking-card h3")
        this.viewdetail = page.locator("//button[text()='View Details']")
        this.spinner = page.locator("#refund-spinner")
        this.refundresult = page.locator("#refund-result")
        this.eventchk = page.locator("h1")
        this.eventid = page.locator(".mx-auto nav span.text-gray-900")
    }


    async bookingRefVerifyFunction(EVENT_TITLE,bookingref) {

        await this.bookingcard.first().waitFor()
        const bookpg = await this.bookingcard

        const BookingInfoTitle = await bookpg.locator("h3").first().textContent()
        console.log("Booking Card Details:" + BookingInfoTitle)
        console.log(BookingInfoTitle.charAt(0))


        const bookingrefid = await bookpg.locator(".booking-ref").first().textContent()
        console.log(bookingrefid)
        console.log(bookingrefid.charAt(0))

        await expect(BookingInfoTitle.charAt(0)).toBe(bookingrefid.charAt(0))


        const BookingInfo = await this.bookinginfo.allTextContents()
        console.log("Booking Card Details:" + BookingInfo)

        const Bookingreflist = await this.bookingcard
        const Bookingcardcount = await Bookingreflist.count()
        console.log("Bookingcard count is :" + Bookingcardcount)

        for (let i = 0; i < Bookingcardcount; i++) {
            console.log("****")
            const bklist = await Bookingreflist.nth(i)
            const bookrefname = await bklist.locator(".booking-ref ").textContent()
            if (bookrefname.includes(bookingref)) {
                console.log(bookrefname)
                console.log(await bklist.locator("h3").textContent())
                await expect(await bklist.locator("h3")).toHaveText(EVENT_TITLE)
                break;

            }
        }


    }

    async refundFunction(tktcount) {

        await this.viewdetail.first().click()
        await expect(await this.eventchk).toBeVisible()
        console.log(await this.eventid.textContent())
        console.log(await this.eventchk.textContent())
        await this.page.locator("#check-refund-btn").click()
        await expect(await this.spinner).toBeVisible()
        await expect(await this.spinner).toBeHidden({ timeout: 6000 })

        const refunddetail = await this.refundresult.textContent()
        await expect(await this.refundresult).toBeVisible()
        console.log(refunddetail)
        await expect(refunddetail).toContain("Not eligible for refund")
        await expect(refunddetail).toContain(`Group bookings (${tktcount} tickets) are non-refundable`)




    }


}

module.exports={BookingPage}