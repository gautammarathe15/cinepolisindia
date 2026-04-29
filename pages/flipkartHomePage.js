class FlipkartHomePage {
    constructor(page) {
        this.page = page;
        this.searchInput = page.locator('input[placeholder*="Search"]').first();
        this.loginPopupCloseButton = page.locator('button._2doB4z, button[title="Login"]').first();
        this.loginButton = page.getByTitle('Login');
    }

    async goto(url) {
        await this.page.goto(url, { waitUntil: 'domcontentloaded' });
        await this.page.waitForLoadState('networkidle', { timeout: 30000 });
        await this.searchInput.waitFor({ state: 'visible', timeout: 15000 });
    }

    async closeLoginPopupIfVisible() {
        try {
            // Try multiple selectors for the close button
            const closeSelectors = [
                'button._2doB4z',
                'button[title="Login"]',
                'button._2KpZ6l._2doB4z',
                'span._30XB9F'
            ];
            
            for (const selector of closeSelectors) {
                try {
                    const button = this.page.locator(selector).first();
                    if (await button.isVisible({ timeout: 2000 })) {
                        await button.click();
                        await this.page.waitForTimeout(1000);
                        break;
                    }
                } catch (e) {
                    // Continue to next selector
                }
            }
        } catch (e) {
            // Popup might not appear, continue
        }
    }

    async searchFor(product) {
        await this.searchInput.waitFor({ state: 'visible', timeout: 10000 });
        await this.searchInput.clear();
        await this.searchInput.fill(product);
        await this.page.keyboard.press('Enter');
        await this.page.waitForLoadState('networkidle', { timeout: 30000 });
    }

    async clickLogin() {
        await this.loginButton.click();
    }
}

module.exports = { FlipkartHomePage };
