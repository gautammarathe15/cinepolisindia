
const { test, expect } = require('@playwright/test');
const { FlipkartHomePage } = require('../pages/flipkartHomePage');
const { FlipkartSearchResultsPage } = require('../pages/flipkartSearchResultsPage');
const { FlipkartProductPage } = require('../pages/flipkartProductPage');
const { FlipkartCartPage } = require('../pages/flipkartCartPage');

test.describe('Flipkart E-commerce Automation', () => {
  test.beforeEach(async ({ page }) => {
    const homePage = new FlipkartHomePage(page);
    await homePage.goto("https://www.flipkart.com/");
    await homePage.closeLoginPopupIfVisible();
  });

  test('Test 1 - Search "boAt headphones" and verify search results', async ({ page }) => {
    const homePage = new FlipkartHomePage(page);
    const resultsPage = new FlipkartSearchResultsPage(page);

    await homePage.searchFor('boAt headphones');
    expect(await resultsPage.isResultsVisible()).toBeTruthy();
  });

  test('Test 2 - Apply price filter ₹1,000—₹3,000 and verify product appears', async ({ page }) => {
    const homePage = new FlipkartHomePage(page);
    const resultsPage = new FlipkartSearchResultsPage(page);

    await homePage.searchFor('boAt headphones');
    await resultsPage.applyPriceFilter('₹1,000', '₹3,000');
    expect(await resultsPage.isResultsVisible()).toBeTruthy();
  });

  test('Test 3 - Verify product details in new tab', async ({ page }) => {
    const homePage = new FlipkartHomePage(page);
    const resultsPage = new FlipkartSearchResultsPage(page);
    const productPage = new FlipkartProductPage(page);

    await homePage.searchFor('boAt headphones');
    const firstProductTitle = await resultsPage.getFirstProductTitle();
    await resultsPage.clickFirstProduct();

    expect(await productPage.getProductTitle()).toContain(firstProductTitle.split(' ')[0]);
    expect(await productPage.isAddToCartVisible()).toBeTruthy();
  });

  test('Test 4 - Add product to cart and verify in cart page', async ({ page }) => {
    const homePage = new FlipkartHomePage(page);
    const resultsPage = new FlipkartSearchResultsPage(page);
    const productPage = new FlipkartProductPage(page);
    const cartPage = new FlipkartCartPage(page);

    await homePage.searchFor('boAt headphones');
    const expectedTitle = await resultsPage.getFirstProductTitle();
    await resultsPage.clickFirstProduct();
    await productPage.clickAddToCart();

    await cartPage.goto();
    expect(await cartPage.getProductName()).toContain(expectedTitle.split(' ')[0]);
  });

  test('Test 5 - Search non-existent product and verify no results message', async ({ page }) => {
    const homePage = new FlipkartHomePage(page);
    const resultsPage = new FlipkartSearchResultsPage(page);

    await homePage.searchFor('xyzabc123notaproduct');
    expect(await resultsPage.isNoResultsMessageVisible()).toBeTruthy();
  });
});
