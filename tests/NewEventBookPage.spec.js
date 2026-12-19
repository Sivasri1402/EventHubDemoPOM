const { test, browser, expect } = require("@playwright/test")
const { futureDateValue } = require("../utils/function.js")
test("NewEvent", async ({ browser }) => {

    let seatdetail = 0
    let seatNumBeforeBook = 0
    let seatNumAfterBook = 0

    const context = await browser.newContext();
    const page = await context.newPage()

    await page.goto("https://eventhub.rahulshettyacademy.com/login")
    await page.getByPlaceholder("you@email.com").fill("sivagowthi@gmail.com")
    await page.locator("#password").fill("Abcd@1234")
    await page.locator("#login-btn").click()
    const loginid = await page.locator("#user-email-display").textContent()
    console.log(loginid)
    await expect(await page.locator("#user-email-display")).toBeVisible()

    //Add new event

    await page.locator("//button[text()='Admin']").click()
    await page.locator("a.items-center").filter({ hasText: "Manage Events" }).click()
    await expect(await page.locator("//h2[text()='+ New Event']")).toBeVisible()
    await page.getByPlaceholder("Event title").fill("CorporateNight")
    const category = await page.locator("#category")
    await category.selectOption({ label: 'Festival' })
    await page.locator("#city").fill("Chennai")
    await page.getByPlaceholder("Venue name & address").fill("BSR Mall,RoofTop Restro")
    await page.locator("//input[@id='event-date-&-time']").fill(futureDateValue())
    await page.locator("[id='price-($)']").fill("1000")
    await page.locator("#total-seats").fill("250")
    await page.locator("[id='add-event-btn']").click()
    await expect(await page.locator("//table//tbody//tr").filter({ hasText: 'Corporate' })).toBeVisible()

    //Go to Event added event present or not check for seat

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

        if (eventname.includes("CorporateNight")) {
            seatdetail = await event.locator("div span.text-emerald-600").textContent()
            seatNumBeforeBook = parseInt(seatdetail.split(" ")[0])
            console.log(seatNumBeforeBook)
            console.log(typeof seatNumBeforeBook)
            await event.locator("a[data-testid='book-now-btn']").click()
            break;
        }
    }

    //Fill Booking details
    await expect(await page.locator("//h2")).toBeVisible()
    await page.locator("//button[text()='+']").click()
    console.log("TicketCount is:" + await page.locator("#ticket-count").textContent())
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

    //Verify in My Bookings --whether addedbookingtitile visible 
    await page.locator("[data-testid='nav-bookings']").click()
    await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/bookings")


    await page.locator("#booking-card").first().waitFor()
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
            await expect(await bklist.locator("h3")).toHaveText("CorporateNight")
            break;

        }
    }

    //Verify seat reduction
    await page.locator("#nav-events").click()
    await page.locator("[data-testid='event-card'] h3").first().waitFor()

    await expect(await page.locator("[data-testid='event-card'] h3").filter({ hasText: 'CorporateNight' })).toBeVisible()
    const cnt = await page.locator("[data-testid='event-card'] h3").count()
    console.log("Eventcard Count is:" + cnt)
    await page.pause()

    const updatedeventlist = await page.locator("[data-testid='event-card']")
    // const updatedeventseatlist = await page.locator("[data-testid='event-card']")
    for (let i = 0; i < cnt; i++) {
        const upevent = await updatedeventlist.nth(i)
        const upeventname = await upevent.locator("h3").textContent()
        console.log(upeventname)

        if (upeventname.includes("CorporateNight")) {
            seatdetail = await upevent.locator("div span.text-emerald-600").textContent()

            seatNumAfterBook = parseInt(seatdetail.split(" ")[0])
            console.log(seatNumAfterBook)
            console.log(typeof seatNumAfterBook)
            break;
        }
    }

    await expect(seatNumAfterBook).toBe(seatNumBeforeBook - 2)
    await page.waitForTimeout(5000)

})


//npx playwright test NewEventBookPage.spec.js