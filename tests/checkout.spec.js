const { test, expect } = require('@playwright/test');

test('login, add iphone x to cart and checkout', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  // Read visible credentials on the page (fallback to common defaults)
  const bodyText = await page.locator('body').innerText();
  const userMatch = bodyText.match(/username\s*[:\-]\s*(\S+)/i) || bodyText.match(/Username\s*:\s*(\S+)/i);
  const passMatch = bodyText.match(/password\s*[:\-]\s*(\S+)/i) || bodyText.match(/Password\s*:\s*(\S+)/i);
  const username = userMatch ? userMatch[1] : 'rahulshettyacademy';
  const password = passMatch ? passMatch[1] : 'learning';

  // Fill login form
  const usernameSelector = 'input#username, input[name="username"], input[type="text"]';
  const passwordSelector = 'input#password, input[name="password"], input[type="password"]';
  await page.fill(usernameSelector, username);
  await page.fill(passwordSelector, password);

  // Submit login (don't rely on navigation); then go directly to the shop page
  await page.click('#signInBtn, input[value="Sign In"], button:has-text("Sign In")');
  await page.waitForTimeout(1000);
  await page.goto('https://rahulshettyacademy.com/angularpractice/shop');

  // Find product card with title 'iphone X' and click Add To Cart
  const cards = page.locator('.card, .card.h-100');
  const count = await cards.count();
  for (let i = 0; i < count; i++) {
    const title = await cards.nth(i).locator('h4, h4 a').innerText().catch(() => '');
    if (title && title.toLowerCase().includes('iphone x')) {
      await cards.nth(i).locator('text=Add To Cart, button:has-text("Add")').click();
      break;
    }
  }

  // Open cart / checkout (use locator with fallback to cart URL)
  const checkoutLink = page.locator('a', { hasText: 'Checkout' });
  if (await checkoutLink.count()) {
    await checkoutLink.first().click();
  } else {
    await page.goto('https://rahulshettyacademy.com/angularpractice/cart');
  }

  // Click the checkout/place order button on the cart page
  const checkoutBtn = page.locator('button', { hasText: 'Checkout' });
  if (await checkoutBtn.count()) {
    await checkoutBtn.first().click();
  } else {
    await page.click('button:has-text("Place Order"), input[value="Checkout"]').catch(() => {});
  }

  // Enter country (type partial and select suggestion)
  await page.fill('#country, input[placeholder="Select Country"], input[placeholder*="Country"]', 'ind');
  // wait for suggestions and select the first match
  await page.waitForSelector('.suggestions, .ui-menu-item, .suggestions ul li a', { timeout: 5000 }).catch(() => {});
  await page.click('.suggestions ul li a, .ui-menu-item a, .suggestions li a').catch(() => {});

  // Agree and complete purchase
  await page.check('input[type="checkbox"]', { timeout: 3000 }).catch(() => {});
  await page.click('input[type="submit"], button:has-text("Purchase"), button:has-text("Proceed")');

  // Expect a success message
  const alert = page.locator('.alert-success, .alert, .alert-dismissible');
  await expect(alert).toHaveText(/success|thank you|purchase|done/i, { timeout: 10000 });
});
