# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SingleBookingRefund.spec.js >> Thrice book
- Location: tests\SingleBookingRefund.spec.js:94:6

# Error details

```
TimeoutError: locator.click: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('//button[text()=\'+\']')
    - locator resolved to <button disabled type="button" class="w-9 h-9 rounded-lg border border-gray-300 flex items-center justify-center text-lg font-bold hover:bg-gray-100 transition-colors disabled:opacity-40">+</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
      - waiting 100ms
    19 × waiting for element to be visible, enabled and stable
       - element is not enabled
     - retrying click action
       - waiting 500ms

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - navigation [ref=e2]:
    - generic [ref=e4]:
      - link "EventHub" [ref=e5] [cursor=pointer]:
        - /url: /
      - generic [ref=e10]:
        - link "Home" [ref=e11] [cursor=pointer]:
          - /url: /
        - link "Events" [ref=e12] [cursor=pointer]:
          - /url: /events
        - link "My Bookings" [ref=e13] [cursor=pointer]:
          - /url: /bookings
        - link "API Docs" [ref=e14] [cursor=pointer]:
          - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
        - button "Admin" [ref=e16] [cursor=pointer]
        - generic [ref=e19]:
          - generic "sivagowthi@gmail.com" [ref=e20]
          - button "Logout" [ref=e21] [cursor=pointer]
  - main [ref=e22]:
    - generic [ref=e23]:
      - navigation [ref=e24]:
        - link "Events" [ref=e25] [cursor=pointer]:
          - /url: /events
        - generic [ref=e26]: /
        - generic [ref=e27]: Dilli Diwali Mela
      - generic [ref=e28]:
        - generic [ref=e29]:
          - img "Dilli Diwali Mela" [ref=e31]
          - generic [ref=e32]:
            - generic [ref=e33]:
              - generic [ref=e34]: Festival
              - generic [ref=e35]: Featured
            - heading "Dilli Diwali Mela" [level=1] [ref=e36]
            - generic [ref=e37]: This is a featured event — always available for practice
            - generic [ref=e40]:
              - generic [ref=e41]:
                - generic [ref=e42]: 📅
                - generic [ref=e43]:
                  - paragraph [ref=e44]: Date
                  - paragraph [ref=e45]: Tuesday, 20 October
              - generic [ref=e46]:
                - generic [ref=e47]: 🕐
                - generic [ref=e48]:
                  - paragraph [ref=e49]: Time
                  - paragraph [ref=e50]: 10:30 pm
              - generic [ref=e51]:
                - generic [ref=e52]: 📍
                - generic [ref=e53]:
                  - paragraph [ref=e54]: Venue
                  - paragraph [ref=e55]: Pragati Maidan Exhibition Grounds
              - generic [ref=e56]:
                - generic [ref=e57]: 🌆
                - generic [ref=e58]:
                  - paragraph [ref=e59]: City
                  - paragraph [ref=e60]: Delhi
              - generic [ref=e61]:
                - generic [ref=e62]: 🎫
                - generic [ref=e63]:
                  - paragraph [ref=e64]: Available
                  - paragraph [ref=e65]: 2 / 10000 seats
              - generic [ref=e66]:
                - generic [ref=e67]: 💰
                - generic [ref=e68]:
                  - paragraph [ref=e69]: Price per ticket
                  - paragraph [ref=e70]: $300
            - generic [ref=e71]:
              - heading "About this event" [level=2] [ref=e72]
              - paragraph [ref=e73]: Celebrate the Festival of Lights at the grandest Diwali Mela in North India. Enjoy 200+ stalls of artisanal crafts, street food, folk performances, fireworks, and cultural showcases spanning three vibrant evenings.
        - generic [ref=e75]:
          - generic [ref=e76]:
            - heading "Book Tickets" [level=2] [ref=e77]
            - generic [ref=e78]: $300
          - paragraph [ref=e79]: per ticket
          - generic [ref=e80]:
            - generic [ref=e81]:
              - generic [ref=e82]: Tickets
              - generic [ref=e83]:
                - button "−" [ref=e84] [cursor=pointer]
                - generic [ref=e85]: "2"
                - button "+" [disabled] [ref=e86]
                - generic [ref=e87]: (max 2)
            - generic [ref=e88]:
              - generic [ref=e89]: Full Name*
              - textbox "Full Name*" [required] [ref=e90]:
                - /placeholder: Your full name
            - generic [ref=e91]:
              - generic [ref=e92]: Email*
              - textbox "Email*" [required] [ref=e93]:
                - /placeholder: you@email.com
            - generic [ref=e94]:
              - generic [ref=e95]: Phone Number*
              - textbox "Phone Number*" [required] [ref=e96]:
                - /placeholder: +91 98765 43210
            - generic [ref=e97]:
              - generic [ref=e98]:
                - generic [ref=e99]: $300 × 2 tickets
                - generic [ref=e100]: $600
              - generic [ref=e101]:
                - generic [ref=e102]: Total
                - generic [ref=e103]: $600
            - button "Confirm Booking" [ref=e104] [cursor=pointer]
  - contentinfo [ref=e105]:
    - generic [ref=e106]:
      - generic [ref=e107]:
        - generic [ref=e108]:
          - heading "Rahul Shetty Academy" [level=3] [ref=e109]
          - paragraph [ref=e110]: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
        - generic [ref=e111]:
          - heading "Popular Courses" [level=3] [ref=e112]
          - list [ref=e113]:
            - listitem [ref=e114]:
              - link "Selenium WebDriver with Java" [ref=e115] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=e116]:
              - link "Playwright with JavaScript" [ref=e117] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=e118]:
              - link "RestAssured API Testing" [ref=e119] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=e120]:
              - link "Cypress End-to-End Testing" [ref=e121] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=e122]:
              - link "Appium Mobile Testing" [ref=e123] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
        - generic [ref=e124]:
          - heading "QA Job Hiring Platform" [level=3] [ref=e125]
          - paragraph [ref=e126]: Get hired faster — take skill assessments trusted by top QA employers worldwide.
          - link "techsmarthire.com →" [ref=e127] [cursor=pointer]:
            - /url: https://techsmarthire.com/
        - generic [ref=e128]:
          - heading "EventHub Practice App" [level=3] [ref=e129]
          - list [ref=e130]:
            - listitem [ref=e131]:
              - link "Browse Events" [ref=e132] [cursor=pointer]:
                - /url: /events
            - listitem [ref=e133]:
              - link "My Bookings" [ref=e134] [cursor=pointer]:
                - /url: /bookings
            - listitem [ref=e135]:
              - link "Manage Events" [ref=e136] [cursor=pointer]:
                - /url: /admin/events
            - listitem [ref=e137]:
              - link "API Documentation" [ref=e138] [cursor=pointer]:
                - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
      - generic [ref=e139]:
        - paragraph [ref=e140]: © 2026 Rahul Shetty Academy. All rights reserved.
        - generic [ref=e141]:
          - link "rahulshettyacademy.com →" [ref=e142] [cursor=pointer]:
            - /url: https://rahulshettyacademy.com/
          - link "techsmarthire.com →" [ref=e143] [cursor=pointer]:
            - /url: https://techsmarthire.com/
  - alert [ref=e144]
```

# Test source

```ts
  41  |         }
  42  |     }
  43  | 
  44  |     //await page.pause()
  45  |     await page.locator("h2").first().waitFor()
  46  | 
  47  |     await expect(await page.locator('//h2[text()="Book Tickets"]')).toBeVisible()
  48  |     //await page.locator("//button[text()='+']").click()
  49  |     console.log("TicketCount is:" + await page.locator("#ticket-count").textContent())
  50  |     await page.locator("#customerName").fill("Sivasri")
  51  |     await page.locator("//input[@id='customer-email']").fill("sample@gmail.com")
  52  |     await page.locator("#phone").fill("9876543210")
  53  |     await page.locator("#confirm-booking").click()
  54  | 
  55  | 
  56  |     await page.locator("[data-testid='nav-bookings']").click()
  57  |     await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/bookings")
  58  |     await page.locator("#booking-card").first().waitFor()
  59  |     const bookpg = await page.locator("#booking-card")
  60  | 
  61  |     const BookingInfoTitle = await bookpg.locator("h3").first().textContent()
  62  |     console.log("Booking Card Details:" + BookingInfoTitle)
  63  |     console.log(BookingInfoTitle.charAt(0))
  64  | 
  65  | 
  66  |     const bookingref = await bookpg.locator(".booking-ref").first().textContent()
  67  |     console.log(bookingref)
  68  |     console.log(bookingref.charAt(0))
  69  | 
  70  |     await expect(BookingInfoTitle.charAt(0)).toBe(bookingref.charAt(0))
  71  |     await page.locator("//button[text()='View Details']").first().click()
  72  |     await expect(await page.locator("h1")).toBeVisible()
  73  |     console.log(await page.locator(".mx-auto nav span.text-gray-900").textContent())
  74  |     console.log(await page.locator("h1").textContent())
  75  |     await page.locator("#check-refund-btn").click()
  76  |     await expect(await page.locator("#refund-spinner")).toBeVisible()
  77  |     await expect(await page.locator("#refund-spinner")).toBeHidden({ timeout: 6000 })
  78  | 
  79  |     const refunddetail = await page.locator("#refund-result").textContent()
  80  |     await expect(await page.locator("#refund-result")).toBeVisible()
  81  |     console.log(refunddetail)
  82  |     await expect(refunddetail).toContain("Eligible for refund")
  83  |     await expect(refunddetail).toContain("Single-ticket bookings qualify for a full refund")
  84  | 
  85  | 
  86  | 
  87  | 
  88  | 
  89  | 
  90  | 
  91  | 
  92  | })
  93  | 
  94  | test.only('Thrice book', async ({ browser }) => {
  95  | 
  96  |     let seatdetail = 0
  97  |     let seatNumBeforeBook = 0
  98  |     let seatNumAfterBook = 0
  99  | 
  100 | 
  101 |     const context = await browser.newContext();
  102 |     const page = await context.newPage()
  103 |     await page.goto("https://eventhub.rahulshettyacademy.com/login")
  104 |     await page.getByPlaceholder("you@email.com").fill("sivagowthi@gmail.com")
  105 |     await page.locator("#password").fill("Abcd@1234")
  106 |     await page.locator("#login-btn").click()
  107 |     //await page.pause()
  108 |     const loginid = await page.locator("#user-email-display").textContent()
  109 |     console.log(loginid)
  110 |     await expect(await page.locator("#user-email-display")).toBeVisible()
  111 | 
  112 | 
  113 |     await page.locator("[data-testid='event-card'] h3").first().waitFor()
  114 |     const count = await page.locator("[data-testid='event-card'] h3").count()
  115 |     console.log("Eventcard Count is:" + count)
  116 | 
  117 |     const eventlist = await page.locator("[data-testid='event-card']")
  118 |     const eventseatlist = await page.locator("[data-testid='event-card']")
  119 | 
  120 |     for (let i = 0; i < count; i++) {
  121 |         const event = await eventlist.nth(i)
  122 |         const eventname = await event.locator("h3").textContent()
  123 |         console.log(eventname)
  124 | 
  125 |         if (eventname.includes("Dilli Diwali Mela")) {
  126 |             seatdetail = await event.locator("div span.text-amber-600").textContent()
  127 |             seatNumBeforeBook = parseInt(seatdetail.split(" ")[0])
  128 |             console.log(seatNumBeforeBook)
  129 |             console.log(typeof seatNumBeforeBook)
  130 |             await event.locator("a[data-testid='book-now-btn']").click()
  131 |             break;
  132 |         }
  133 |     }
  134 | 
  135 |     //await page.pause()
  136 |     await page.locator("h2").first().waitFor()
  137 | 
  138 |     await expect(await page.locator('//h2[text()="Book Tickets"]')).toBeVisible()
  139 |     const tktbtn=await page.locator("//button[text()='+']")
  140 |     for(let i=0;i<2;i++){
> 141 |     await tktbtn.click()
      |                  ^ TimeoutError: locator.click: Timeout 10000ms exceeded.
  142 |     }
  143 |     const tktcount=await page.locator("#ticket-count").textContent()
  144 |     console.log("TicketCount is:" + tktcount)
  145 |     await page.locator("#customerName").fill("Sivasri")
  146 |     await page.locator("//input[@id='customer-email']").fill("sample@gmail.com")
  147 |     await page.locator("#phone").fill("9876543210")
  148 |     await page.locator("#confirm-booking").click()
  149 | 
  150 | 
  151 |     await page.locator("[data-testid='nav-bookings']").click()
  152 |     await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/bookings")
  153 |     await page.locator("#booking-card").first().waitFor()
  154 |     const bookpg = await page.locator("#booking-card")
  155 | 
  156 |     const BookingInfoTitle = await bookpg.locator("h3").first().textContent()
  157 |     console.log("Booking Card Details:" + BookingInfoTitle)
  158 |     console.log(BookingInfoTitle.charAt(0))
  159 | 
  160 | 
  161 |     const bookingref = await bookpg.locator(".booking-ref").first().textContent()
  162 |     console.log(bookingref)
  163 |     console.log(bookingref.charAt(0))
  164 | 
  165 |     await expect(BookingInfoTitle.charAt(0)).toBe(bookingref.charAt(0))
  166 |     await page.locator("//button[text()='View Details']").first().click()
  167 |     await expect(await page.locator("h1")).toBeVisible()
  168 |     console.log(await page.locator(".mx-auto nav span.text-gray-900").textContent())
  169 |     console.log(await page.locator("h1").textContent())
  170 |     await page.locator("#check-refund-btn").click()
  171 |     await expect(await page.locator("#refund-spinner")).toBeVisible()
  172 |     await expect(await page.locator("#refund-spinner")).toBeHidden({ timeout: 6000 })
  173 | 
  174 |     const refunddetail = await page.locator("#refund-result").textContent()
  175 |     await expect(await page.locator("#refund-result")).toBeVisible()
  176 |     console.log(refunddetail)
  177 |     await expect(refunddetail).toContain("Not eligible for refund")
  178 |     await expect(refunddetail).toContain(`Group bookings (${tktcount} tickets) are non-refundable`)
  179 | 
  180 | 
  181 | 
  182 | 
  183 | 
  184 | 
  185 | 
  186 | 
  187 | })
  188 | 
  189 | //npx playwright test SingleBookingRefund.spec.js
  190 | 
  191 | 
  192 | //npx playwright test SingleBookingRefund.spec.js
  193 | 
```