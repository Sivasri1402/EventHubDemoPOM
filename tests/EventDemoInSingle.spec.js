const { test, browser, expect } = require("@playwright/test")
const { futureDateValue } = require("../utils/function.js")

const BASE_URL = "https://eventhub.rahulshettyacademy.com";
const username = "sivagowthi@gmail.com"
const password = "Abcd@1234"
const EVENT_TITLE = "GirlsEvent"

test("Login", async ({ browser }) => {

    let seatdetail = 0
    let seatNumBeforeBook = 0
    let seatNumAfterBook = 0

    const context = await browser.newContext();
    const page = await context.newPage()

    await page.goto(`${BASE_URL}/login`)
    await page.getByPlaceholder("you@email.com").fill(username)
    await page.locator("#password").fill(password)
    await page.locator("#login-btn").click()

    

    const loginid = await page.locator("#user-email-display").textContent()
    console.log(loginid)
    await expect(await page.locator("#user-email-display").textContent()).toBe(username)


    await page.locator("//button[text()='Admin']").click()
    await page.locator("a.items-center").filter({ hasText: "Manage Events" }).click()
    await expect(await page.locator("//h2[text()='+ New Event']")).toBeVisible()
    await page.getByPlaceholder("Event title").fill(EVENT_TITLE)
    const category = await page.locator("#category")
    await category.selectOption({ label: 'Festival' })
    await page.locator("#city").fill("Chennai")
    await page.getByPlaceholder("Venue name & address").fill("BSR Mall,RoofTop Restro")
    await page.locator("//input[@id='event-date-&-time']").fill(futureDateValue())
    await page.locator("[id='price-($)']").fill("1000")
    await page.locator("#total-seats").fill("250")
    await page.locator("[id='add-event-btn']").click()
    await expect(await page.locator("//table//tbody//tr").filter({ hasText: 'Girls'})).toBeVisible()


    await page.locator("#nav-events").click()
    console.log(await page.locator("//h1").textContent())
    await expect(await page.locator("//h1")).toBeVisible()
    await page.locator("[data-testid='event-card'] h3").first().waitFor()
    const count = await page.locator("[data-testid='event-card'] h3").count()
    console.log("Eventcard Count is:" + count)

    const eventlist = await page.locator("[data-testid='event-card']")
    const eventseatlist = await page.locator("[data-testid='event-card']")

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
 //await page.pause()
    await expect(await page.locator("//h2")).toBeVisible()
    const tktbtn=await page.locator("//button[text()='+']")
    for(let i=0;i<1;i++){
    await tktbtn.click()
    }
    const tktcount=await page.locator("#ticket-count").textContent()
    console.log("TicketCount is:" + tktcount)
    await page.locator("#customerName").fill("Sivasri")
    await page.locator("//input[@id='customer-email']").fill("sample@gmail.com")
    await page.locator("#phone").fill("9876543210")
    await page.locator("#confirm-booking").click()

    // Verify booking confirmation and get BookingRefId
    const confirmmsg = await page.locator(".text-center h3").textContent();
    console.log(confirmmsg)
    await expect(await page.locator(".text-center h3")).toHaveText(confirmmsg)

    const bookingref = await page.locator(".booking-ref").textContent()
    console.log("Your Booking Reference is :" + bookingref)
    await expect(await page.locator(".booking-ref").textContent()).toBe(bookingref)

    await page.locator("[data-testid='nav-bookings']").click()
    await expect(page).toHaveURL(`${BASE_URL}/bookings`)


    await page.locator("#booking-card").first().waitFor()


    const bookpg = await page.locator("#booking-card")

    const BookingInfoTitle = await bookpg.locator("h3").first().textContent()
    console.log("Booking Card Details:" + BookingInfoTitle)
    console.log(BookingInfoTitle.charAt(0))


    const bookingrefid = await bookpg.locator(".booking-ref").first().textContent()
    console.log(bookingrefid)
    console.log(bookingrefid.charAt(0))

    await expect(BookingInfoTitle.charAt(0)).toBe(bookingrefid.charAt(0))


    const BookingInfo = await page.locator("#booking-card h3").allTextContents()
    console.log("Booking Card Details:" + BookingInfo)

    const Bookingreflist = await page.locator("#booking-card")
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

    await page.locator("//button[text()='View Details']").first().click()
    await expect(await page.locator("h1")).toBeVisible()
    console.log(await page.locator(".mx-auto nav span.text-gray-900").textContent())
    console.log(await page.locator("h1").textContent())
    await page.locator("#check-refund-btn").click()
    await expect(await page.locator("#refund-spinner")).toBeVisible()
    await expect(await page.locator("#refund-spinner")).toBeHidden({ timeout: 6000 })

    const refunddetail = await page.locator("#refund-result").textContent()
    await expect(await page.locator("#refund-result")).toBeVisible()
    console.log(refunddetail)
    await expect(refunddetail).toContain("Not eligible for refund")
    await expect(refunddetail).toContain(`Group bookings (${tktcount} tickets) are non-refundable`)








})

//npx playwright test EventDemoInSingle.spec.js