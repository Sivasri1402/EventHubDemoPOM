const { test, browser, expect } = require("@playwright/test")

test('single book', async ({ browser }) => {

    let seatdetail = 0
    let seatNumBeforeBook = 0
    let seatNumAfterBook = 0


    const context = await browser.newContext();
    const page = await context.newPage()
    await page.goto("https://eventhub.rahulshettyacademy.com/login")
    await page.getByPlaceholder("you@email.com").fill("sivagowthi@gmail.com")
    await page.locator("#password").fill("Abcd@1234")
    await page.locator("#login-btn").click()
    //await page.pause()
    const loginid = await page.locator("#user-email-display").textContent()
    console.log(loginid)
    await expect(await page.locator("#user-email-display")).toBeVisible()


    await page.locator("[data-testid='event-card'] h3").first().waitFor()
    const count = await page.locator("[data-testid='event-card'] h3").count()
    console.log("Eventcard Count is:" + count)

    const eventlist = await page.locator("[data-testid='event-card']")
    const eventseatlist = await page.locator("[data-testid='event-card']")

    for (let i = 0; i < count; i++) {
        const event = await eventlist.nth(i)
        const eventname = await event.locator("h3").textContent()
        console.log(eventname)

        if (eventname.includes("Dilli Diwali Mela")) {
            seatdetail = await event.locator("div span.text-amber-600").textContent()
            seatNumBeforeBook = parseInt(seatdetail.split(" ")[0])
            console.log(seatNumBeforeBook)
            console.log(typeof seatNumBeforeBook)
            await event.locator("a[data-testid='book-now-btn']").click()
            break;
        }
    }

    //await page.pause()
    await page.locator("h2").first().waitFor()

    await expect(await page.locator('//h2[text()="Book Tickets"]')).toBeVisible()
    //await page.locator("//button[text()='+']").click()
    console.log("TicketCount is:" + await page.locator("#ticket-count").textContent())
    await page.locator("#customerName").fill("Sivasri")
    await page.locator("//input[@id='customer-email']").fill("sample@gmail.com")
    await page.locator("#phone").fill("9876543210")
    await page.locator("#confirm-booking").click()


    await page.locator("[data-testid='nav-bookings']").click()
    await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/bookings")
    await page.locator("#booking-card").first().waitFor()
    const bookpg = await page.locator("#booking-card")

    const BookingInfoTitle = await bookpg.locator("h3").first().textContent()
    console.log("Booking Card Details:" + BookingInfoTitle)
    console.log(BookingInfoTitle.charAt(0))


    const bookingref = await bookpg.locator(".booking-ref").first().textContent()
    console.log(bookingref)
    console.log(bookingref.charAt(0))

    await expect(BookingInfoTitle.charAt(0)).toBe(bookingref.charAt(0))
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
    await expect(refunddetail).toContain("Eligible for refund")
    await expect(refunddetail).toContain("Single-ticket bookings qualify for a full refund")








})

test.only('Thrice book', async ({ browser }) => {

    let seatdetail = 0
    let seatNumBeforeBook = 0
    let seatNumAfterBook = 0


    const context = await browser.newContext();
    const page = await context.newPage()
    await page.goto("https://eventhub.rahulshettyacademy.com/login")
    await page.getByPlaceholder("you@email.com").fill("sivagowthi@gmail.com")
    await page.locator("#password").fill("Abcd@1234")
    await page.locator("#login-btn").click()
    //await page.pause()
    const loginid = await page.locator("#user-email-display").textContent()
    console.log(loginid)
    await expect(await page.locator("#user-email-display")).toBeVisible()


    await page.locator("[data-testid='event-card'] h3").first().waitFor()
    const count = await page.locator("[data-testid='event-card'] h3").count()
    console.log("Eventcard Count is:" + count)

    const eventlist = await page.locator("[data-testid='event-card']")
    const eventseatlist = await page.locator("[data-testid='event-card']")

    for (let i = 0; i < count; i++) {
        const event = await eventlist.nth(i)
        const eventname = await event.locator("h3").textContent()
        console.log(eventname)

        if (eventname.includes("Dilli Diwali Mela")) {
            seatdetail = await event.locator("div span.text-amber-600").textContent()
            seatNumBeforeBook = parseInt(seatdetail.split(" ")[0])
            console.log(seatNumBeforeBook)
            console.log(typeof seatNumBeforeBook)
            await event.locator("a[data-testid='book-now-btn']").click()
            break;
        }
    }

    //await page.pause()
    await page.locator("h2").first().waitFor()

    await expect(await page.locator('//h2[text()="Book Tickets"]')).toBeVisible()
    const tktbtn=await page.locator("//button[text()='+']")
    for(let i=0;i<2;i++){
    await tktbtn.click()
    }
    const tktcount=await page.locator("#ticket-count").textContent()
    console.log("TicketCount is:" + tktcount)
    await page.locator("#customerName").fill("Sivasri")
    await page.locator("//input[@id='customer-email']").fill("sample@gmail.com")
    await page.locator("#phone").fill("9876543210")
    await page.locator("#confirm-booking").click()


    await page.locator("[data-testid='nav-bookings']").click()
    await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/bookings")
    await page.locator("#booking-card").first().waitFor()
    const bookpg = await page.locator("#booking-card")

    const BookingInfoTitle = await bookpg.locator("h3").first().textContent()
    console.log("Booking Card Details:" + BookingInfoTitle)
    console.log(BookingInfoTitle.charAt(0))


    const bookingref = await bookpg.locator(".booking-ref").first().textContent()
    console.log(bookingref)
    console.log(bookingref.charAt(0))

    await expect(BookingInfoTitle.charAt(0)).toBe(bookingref.charAt(0))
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

//npx playwright test SingleBookingRefund.spec.js


//npx playwright test SingleBookingRefund.spec.js
