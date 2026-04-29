const { expect } = require("@playwright/test");

class FreshDirectPage {
    constructor(page) {
        this.page = page;
        this.aboutUs = page.getByRole('link', { name: 'About Us' });
        this.ourStory = page.getByRole('link', { name: 'Our Story' }).first();
        this.findMore = page.getByRole('link', { name: 'Find More' });
        this.downloadBrochure = page.getByRole('link', { name: 'Download the brochure' });
    }

    async navigate(url) {
        await this.page.goto(url);
        // Handle cookie consent if visible
        const consentButton = this.page.getByRole('button', { name: 'Yes, I understand', exact: false });
        if (await consentButton.isVisible()) {
            await consentButton.click();
        }
    }

    async clickAboutUs() {
        await this.aboutUs.click();
    }

    async isOurStoryVisible() {
        await expect(this.ourStory).toBeVisible();
    }

    async clickOurStory() {
        await this.ourStory.click();
    }

    async clickFindMore() {
        await this.findMore.click();
    }

    async downloadBrochureFile() {
        const downloadPromise = this.page.waitForEvent('download');
        await this.downloadBrochure.click();
        const download = await downloadPromise;
        return download;
    }
}

module.exports = FreshDirectPage;
