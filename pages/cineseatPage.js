class SeatPage {
    constructor(page) {
        this.page = page;
        
        // 1. Popup handling - Close icon or Accept button
        this.termsClose = page.locator('.text-white.h-8 > path').or(page.locator('button:has-text("Accept")'));
        
        this.specificSeat = page.locator('td:nth-child(26) > .h-\\[14px\\]').first();
        
        // 4. Use .first() to avoid the "Strict Mode Violation" (multiple hidden buttons)
        this.proceedButton = page.getByRole('button', { name: 'PROCEED' }).first();
    }

    async selectFirstAvailableSeatInRowB() {
        // Step 1: Close blocking popup if it exists
        if (await this.termsClose.first().isVisible({ timeout: 5000 })) {
            await this.termsClose.first().click();
        }

        // Step 2: Direct selection of the first available seat in Row B
        const seat = this.specificSeat;
        await seat.waitFor({ state: 'visible' });
        await seat.click();

        // Step 3: Wait for the UI to update total price before clicking PROCEED
        await this.page.waitForTimeout(1000); 
        await this.proceedButton.click();
    }
}

module.exports = { SeatPage };