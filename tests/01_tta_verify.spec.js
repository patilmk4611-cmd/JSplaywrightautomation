import {test, expect} from '@playwright/test';

test('Verfiy TTA', async ({page}) =>{

    await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');
    await expect(page).toHaveTitle("TTACart");
});