class BookingPage {
    constructor(page) {
        this.page = page;
        // Locators
        this.dateDropdown = page.getByRole('combobox', { name: 'Select Date' });
        this.timeDropdown = page.getByRole('combobox', { name: 'Select Time' });
        this.quickBookButton = page.getByRole('button', { name: 'Quick Book' });
        this.summaryHeading = page.getByRole('heading', { name: 'Booking Summary' });
    }

    async selectDateAndTime(timeSlot) {
    // 1. Open the date dropdown
    await this.dateDropdown.click();

    // 2. Generate Today's Date String
    const date = new Date();
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const todayFullDate = `${day}/${month}/${year}`;

    // 3. Robust Selection Logic
    const todayOption = this.page.getByText(todayFullDate).first();
    const firstAvailableOption = this.page.locator('ul[role="listbox"] li').first();

    if (await todayOption.isVisible()) {
        // Click today if it exists
        await todayOption.click();
    } else {
        // Otherwise click the first date the cinema actually has available
        await firstAvailableOption.click();
        console.log("Today's date wasn't available, selected the first available date instead.");
    }


    await this.timeDropdown.click();

    // 4. SELECT FIRST TIME AUTOMATICALLY
    // targets the first <li> element in the listbox
    const firstTimeSlot = this.page.locator('ul[role="listbox"] li').first();
    
    // Ensure the list is populated before clicking to avoid errors
    await firstTimeSlot.waitFor({ state: 'visible' });
    await firstTimeSlot.click();
    
    // 5. Click Quick Book
    await this.quickBookButton.click();
    }



}

module.exports = { BookingPage };
