class FlipkartProductPage {
    constructor(page) {
        this.page = page;
        this.productTitle = page.locator('span.B_NuCI, h1.yhB1nd span').first();
        this.productPrice = page.locator('div._30jeq3._16Jk6d, div._25b18c div._30jeq3').first();
        this.addToCartButton = page.locator('button._2KpZ6l._2U9uOA._3v1-ww, button[data-csa-c-action-name="addToCart"]').first();
    }

    async getProductTitle() {
        return await this.productTitle.innerText();
    }

    async getProductPrice() {
        return await this.productPrice.innerText();
    }

    async isAddToCartVisible() {
        return await this.addToCartButton.isVisible();
    }

    async clickAddToCart() {
        await this.addToCartButton.click();
    }
}

module.exports = { FlipkartProductPage };
