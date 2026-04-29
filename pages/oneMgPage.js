const BasePage = require('./basePage');

class OneMgPage extends BasePage {
  // URL
  URL = 'https://www.1mg.com/';

  // Selectors
  LOGO_SELECTOR = 'a[title="1mg - India\'s Largest Online Medicine Delivery Service"]';
  SEARCH_BOX_SELECTOR = 'input[placeholder*="Search"]';
  HEADER_SELECTOR = 'header';

  /**
   * Navigate to 1mg homepage
   */
  async navigateToHomepage() {
    await this.navigateTo(this.URL);
    // Wait for the page to load
    //await this.page.waitForLoadState('networkidle');
  }

  /**
   * Verify if homepage is loaded successfully
   */
  async isHomepageLoaded() {
    try {
      // Check if URL contains 1mg
      const currentUrl = await this.getURL();
      const isURLCorrect = currentUrl.includes('1mg.com');
      await this.page.pause(30000); // Wait for 2 seconds to ensure elements load

      // Check if header is visible
      const isHeaderVisible = await this.isVisible(this.HEADER_SELECTOR);

      // Check if page title contains 1mg
      const pageTitle = await this.getTitle();
      const isTitleCorrect = pageTitle.includes('Tata 1mg') || pageTitle.includes('medicine');

      return isURLCorrect && isHeaderVisible && isTitleCorrect;
    } catch (error) {
      console.error('Error verifying homepage load:', error);
      return false;
    }
  }

  /**
   * Get page title
   */
  async getPageTitle() {
    return await this.getTitle();
  }

  /**
   * Get current URL
   */
  async getCurrentUrl() {
    return await this.getURL();
  }

  /**
   * Check if search box is visible
   */
  async isSearchBoxVisible() {
    return await this.isVisible(this.SEARCH_BOX_SELECTOR);
  }
}

module.exports = OneMgPage;
