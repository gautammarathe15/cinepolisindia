class CinepolisHomePage {
    constructor(page) {
        this.page = page; 
        
        // City & Dropdown Locators
        this.citySearchBox = page.getByRole('searchbox', { name: 'Search a City' });
        this.cityButton = (cityName) => this.page.getByRole('button', { name: cityName, exact: true });
        this.cinemaDropdown = page.getByRole('combobox', { name: 'Select Cinema' });
        this.movieDropdown = page.getByRole('combobox', { name: 'Select Movie' });
        this.dateDropdown = page.getByRole('combobox', { name: 'Select Date' });
        
        // NEW: Time and Quick Book Locators
        this.timeDropdown = page.getByRole('combobox', { name: 'Select Time' });
        this.quickBookButton = page.getByRole('button', { name: 'Quick Book' });
        
        this.dropdownOption = (name) => this.page.getByRole('option', { name: name });
    }

    async selectCity(cityName) {
        await this.citySearchBox.click();
        await this.citySearchBox.fill(cityName);
        await this.cityButton(cityName).click();
    }

    async selectCinemaAndMovie(cinemaName, movieName) {
        await this.cinemaDropdown.click();
        await this.dropdownOption(cinemaName).waitFor({ state: 'visible' });
        await this.dropdownOption(cinemaName).click();

        await this.movieDropdown.click();
        await this.dropdownOption(movieName).waitFor({ state: 'visible' });
        await this.dropdownOption(movieName).click();
    }

}

module.exports = { CinepolisHomePage };