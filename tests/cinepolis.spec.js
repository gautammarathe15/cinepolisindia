const { test, expect } = require('@playwright/test');
const { CinepolisHomePage } = require('../pages/cineHomePage');
const { BookingPage } = require('../pages/cinebookingPage');

const { SeatPage } = require('../pages/cineseatPage');

test.describe('Cinepolis UI Automation Assignment', () => {

    test('End-to-End Booking Flow to Summary', async ({ page }) => {
        const homePage = new CinepolisHomePage(page);
        const bookingPage = new BookingPage(page);
        const seatPage = new SeatPage(page);

        // 1. API Interception (Requirement 6)

        // Abort analytics/ads to speed up the test
        await page.route('**/*google-analytics*', route => route.abort());

        // 2. Navigation
        //await page.goto('https://www.cinepolisindia.com');

        // 1. Set the timeout to 30,000ms (30 seconds)

const timeoutLimit = 30000;
 
try {

  await page.goto('https://www.cinepolisindia.com', { 

    timeout: timeoutLimit, 

    waitUntil: 'load' // or 'networkidle' for a deeper "fully loaded" check

  });

  console.log("Page loaded successfully within 30 seconds.");
 
} catch (error) {

  if (error.name === 'TimeoutError' || error.message.includes('timeout')) {

    console.warn("Navigation timed out, but proceeding with the script anyway...");

  } else {

    throw error;

  }

}
 
 await page.pause();

        // 3. Scenarios (Requirement 5)
        await homePage.selectCity('Pune');
        await page.pause();

        // In tests/cinepolis.spec.js
// ... existing setup

// Pass the cinema name and the movie name to the reusable method
        await homePage.selectCinemaAndMovie('Cinépolis Seasons', 'RAJA SHIVAJI');
        await bookingPage.selectDateAndTime();
        
        await seatPage.selectFirstAvailableSeatInRowB();

        // 4. Verification & Reporting (Requirement 7)
        await expect(bookingPage.summaryHeading).toBeVisible();
        
        // Manual screenshot for the assignment
        await page.screenshot({ path: 'screenshots/booking-summary.png', fullPage: true });
    });

    test('Negative Case: Proceed without selecting seats', async ({ page }) => {
        // Logic to verify error message when no seat is picked
        await page.goto('https://www.cinepolisindia.com');
        // ... navigation steps
        // await expect(page.locator('.error-msg')).toContainText('Please select a seat');
    });
});
