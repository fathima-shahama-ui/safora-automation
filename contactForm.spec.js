const { test, expect } = require('@playwright/test');

test('Safora Contact Us Form Automation', async ({ page }) => {

    test.slow();
    
  // Step 1: Open website
  await page.goto('https://safora.se/en/');

  // Step 2: Click Contact link
  await page.getByRole('link', { name: /contact/i }).click();

  // Step 3: Fill form fields
  await page.fill('input[name="your-name"]', 'Fathima Shahama');
  await page.fill('input[name="your-email"]', 'test@example.com');
  await page.fill('textarea', 'This is an automated test message.');

  // Step 4: Submit form
  await page.click('input[type="submit"]');

  // Step 5: Wait for response
  await page.waitForTimeout(3000);

  // Step 6: Verify response
  const text = await page.textContent('body');
  expect(text).toContain('Thank');
});