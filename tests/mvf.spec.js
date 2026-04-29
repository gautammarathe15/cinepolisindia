const { test, expect } = require('@playwright/test');

test('URL Launch', async ({ page }) => 
{
    await page.goto('https://www.freshdirect.co.uk/');
    await page.pause();
    await page.getByRole('button', { name: 'Yes, I understand', exact: false }).click();
});