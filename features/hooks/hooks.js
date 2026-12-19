
const { Before, After,AfterStep,Status } = require('@cucumber/cucumber')
const { POManager } = require('../../pageobjects/POManager')
const playwright = require('@playwright/test')

Before(async function () {

    const browser = await playwright.chromium.launch({ headless: false })
    const context = await browser.newContext()
    this.page = await context.newPage()


})