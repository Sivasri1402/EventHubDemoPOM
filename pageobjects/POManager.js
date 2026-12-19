const { LoginPage } = require("../pageobjects/LoginPage.js")
const { AddEventPage } = require("../pageobjects/AddEventPage.js")
const { BookEventPage } = require("../pageobjects/BookEventPage.js")
const { BookingPage } = require("../pageobjects/BookingPage.js")
class POManager {

    constructor(page) {
        this.page = page
        this.loginpage = new LoginPage(page)
        this.addeventpage = new AddEventPage(page)
        this.addbookingeventpage = new BookEventPage(page)
        this.mybookingpage = new BookingPage(page)

    }

    getLoginPage() {

        return this.loginpage
    }

    getaddEventPage() {

        return this.addeventpage
    }

    getbookEventPage() {

        return this.addbookingeventpage
    }

    getBookingPage() {

        return this.mybookingpage
    }


}

module.exports={POManager}