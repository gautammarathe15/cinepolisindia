class FlipkartCartPage {
    constructor(page) {
        this.page = page;
        // Reliable cart item title selector - updated
        this.firstCartItemName = page.locator('a._2Kn22P, div._3hE5gU a, div._2-uG6- a').first();
    }

    async goto() {
        await this.page.goto('https://www.flipkart.com/viewcart');
        await this.page.waitForLoadState('networkidle');
    }

    async getProductName() {
        await this.firstCartItemName.waitFor({ state: 'visible', timeout: 10000 });
        return await this.firstCartItemName.innerText();
    }
}

module.exports = { FlipkartCartPage };
