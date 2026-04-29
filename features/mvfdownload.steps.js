const { Given, When, Then, Before, After, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');

setDefaultTimeout(30000);
const FreshDirectPage = require('../../pages/freshdirectPage');

let browser, page, loginPage, homepage;

Before(async function() {
    browser = await chromium.launch();
    page = await browser.newPage();
     FreshDirectPage = new FreshDirectPage(page);

     });
     
     After(async function() {
         await browser.close();
     });
     
     
