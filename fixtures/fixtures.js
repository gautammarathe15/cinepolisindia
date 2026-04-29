const { test: base, expect } = require('@playwright/test');
const CinepolisHomePage = require('../pages/cinepolisHomePage');
const CinepolisLocationPage = require('../pages/cinepolisLocationPage');
const CinepolisShowtimePage = require('../pages/cinepolisShowtimePage');
const Cinepolis​SeatSelectionPage = require('../pages/cinepolis​SeatSelectionPage');
const CinepolisBookingSummaryPage = require('../pages/cinepolisBookingSummaryPage');
const APIInterceptor = require('../utilities/apiInterceptor');

/**
 * Extended test fixture with reusable page objects and utilities
 */
const test = base.extend({
  // Page Objects
  homePage: async ({ page }, use) => {
    const homePage = new CinepolisHomePage(page);
    await use(homePage);
  },

  locationPage: async ({ page }, use) => {
    const locationPage = new CinepolisLocationPage(page);
    await use(locationPage);
  },

  showtimePage: async ({ page }, use) => {
    const showtimePage = new CinepolisShowtimePage(page);
    await use(showtimePage);
  },

  seatSelectionPage: async ({ page }, use) => {
    const seatPage = new Cinepolis​SeatSelectionPage(page);
    await use(seatPage);
  },

  bookingSummaryPage: async ({ page }, use) => {
    const summaryPage = new CinepolisBookingSummaryPage(page);
    await use(summaryPage);
  },

  // API Interceptor
  apiInterceptor: async ({ page }, use) => {
    const interceptor = new APIInterceptor(page);
    await interceptor.initializeInterception();
    await use(interceptor);
  },

  // Test Data
  testData: async ({}, use) => {
    const data = {
      validMovie: 'Avengers: Endgame',
      validLocation: 'Bangalore',
      validTheater: 'Cinepolis Mall of Bangalore',
      validShowtime: '08:00 PM',
      validSeats: ['A1', 'A2', 'A3'],
      invalidMovie: 'NonExistentMovie123',
      invalidLocation: 'InvalidCity',
    };
    await use(data);
  },

  // Browser context setup
  context: async ({ browser }, use) => {
    const context = await browser.newContext({
      viewport: { width: 1366, height: 768 },
      userAgent:
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/90.0.4430.93 Safari/537.36',
    });
    await use(context);
    await context.close();
  },

  // Helper function for booking flow
  completeBookingFlow: async ({ page, homePage, locationPage, showtimePage, seatSelectionPage, bookingSummaryPage }, use) => {
    const bookingHelper = {
      async completeFullBooking(movieName, locationName, theaterName, showtime, seatCount = 2) {
        // Navigate to home
        await homePage.navigateToCinepolis();
        await homePage.verifyHomepageLoaded();

        // Select movie
        await homePage.selectMovieByName(movieName);

        // Select location
        await locationPage.selectLocationByName(locationName);
        await locationPage.selectTheater(theaterName);

        // Select showtime
        await showtimePage.selectShowtimeByTime(showtime);

        // Select seats
        await seatSelectionPage.selectRandomSeats(seatCount);
        await seatSelectionPage.proceedToSummary();

        // Verify booking summary
        await bookingSummaryPage.verifyBookingSummaryPageLoaded();
        return await bookingSummaryPage.getBookingSummaryDetails();
      },
    };

    await use(bookingHelper);
  },

  // Screenshot on failure
  screenshot: async ({ page }, use) => {
    const screenshots = [];
    await use({
      async capture(name) {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const filename = `screenshots/${name}-${timestamp}.png`;
        await page.screenshot({ path: filename, fullPage: true });
        screenshots.push(filename);
        return filename;
      },
      getScreenshots() {
        return screenshots;
      },
    });
  },
});

module.exports = { test, expect };
