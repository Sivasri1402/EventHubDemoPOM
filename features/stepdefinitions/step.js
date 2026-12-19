const { Given, When, Then } = require("@cucumber/cucumber")
const {POManager}=require("../../pageobjects/POManager")


let context;
let page;
let pomanage;
let bookingref;
let tktcount;
let seatBfBook;


Given('You are in LoginPage {string}',{timeout:100*1000}, async function (BASE_URL) {
    pomanage = new POManager(this.page)
    this.loginpage = pomanage.getLoginPage()
    await this.loginpage.goTo(BASE_URL)

})
When('you give {string} and {string} and click on loginbutton', async function (username, password) {

    await this.loginpage.LoginFunction(username, password)

})

Then('verify the event page with your {string} and add event {string} details', async function (username,EVENT_TITLE) {
    const addeventpage = pomanage.getaddEventPage()
    await addeventpage.addEventFunction(username, EVENT_TITLE)


})

When('verify eventtitle {string} in booking {string} you added and book your events', async function (EVENT_TITLE,BASE_URL) {

    const addbookingeventpage = pomanage.getbookEventPage()
    seatBfBook = await addbookingeventpage.veryAddedEventFunction(EVENT_TITLE)
    tktcount = await addbookingeventpage.bookEventFunction()
    bookingref = await addbookingeventpage.bookingConfirmmsgFunction(BASE_URL)

})

Then('verify bookedevent {string} check the Refunddetails', async function (EVENT_TITLE) {
    const mybookingpage = pomanage.getBookingPage()
    await mybookingpage.bookingRefVerifyFunction(EVENT_TITLE, bookingref)
    await mybookingpage.refundFunction(tktcount)

})
