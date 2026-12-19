const { browser, expect } = require("@playwright/test")
const { futureDateValue } = require("../utils/function.js")
const { LoginPage } = require("../pageobjects/LoginPage.js")
const { AddEventPage } = require("../pageobjects/AddEventPage.js")
const { BookEventPage } = require("../pageobjects/BookEventPage.js")
const { BookingPage } = require("../pageobjects/BookingPage.js")
const { POManager } = require("../pageobjects/POManager.js")
const { test } = require("../utils/fixtures.js")



const EVENT_TITLE = "GirlsEvent"
let context;
let page;
let pomanage;
let bookingref;
let tktcount;
let seatBfBook;


test("Login", async ({ authenticatedPage, testdata }) => {


    pomanage = new POManager(authenticatedPage)
    const loginpage = pomanage.getLoginPage()
    await loginpage.goTo(testdata.BASE_URL)
    await loginpage.LoginFunction(testdata.username, testdata.password)

})

test("addEvent", async ({ authenticatedPage, testdata }) => {

    const addeventpage = pomanage.getaddEventPage()
    await addeventpage.addEventFunction(testdata.username, EVENT_TITLE)
})

test("BookingEvent", async ({ authenticatedPage, testdata }) => {

    const addbookingeventpage = pomanage.getbookEventPage()
    seatBfBook = await addbookingeventpage.veryAddedEventFunction(EVENT_TITLE)
    tktcount = await addbookingeventpage.bookEventFunction()
    bookingref = await addbookingeventpage.bookingConfirmmsgFunction(testdata.BASE_URL)

})

test("BookingPageverification", async ({ authenticatedPage, testdata }) => {

    const mybookingpage = pomanage.getBookingPage()
    await mybookingpage.bookingRefVerifyFunction(EVENT_TITLE, bookingref)
    await mybookingpage.refundFunction(tktcount)

})

//npx playwright test EventDemoUsefixture.spec.js