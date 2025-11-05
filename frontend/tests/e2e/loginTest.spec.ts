import { test, expect } from '@playwright/test';

test.describe('Login flow', () => {
  
  test('After login, user successfully redirects to Task Board', async ({ page }) => {

    // Go to login page url
    await page.goto('/login');

    // Enter details like email, password and click on submit button
    await page.fill('input[name="email"][placeholder="Enter your email"]', 'demo@local.com');
    await page.fill('input[name="password"][placeholder="Enter your password"]', 'demo123');
    await page.click('button[type="submit"]');
    
    // Wait for redirect after login
    await page.waitForURL('http://localhost:3000/');

    // Verify URL is still base url
    await expect(page).toHaveURL('http://localhost:3000/');

    // Verify heading “My Todos” is visible
    await expect(page.locator('h1:text("My Todos")')).toBeVisible();

    // Verify user welcome text is visible
    await expect(page.locator('text=Welcome back, demo@local.com')).toBeVisible();
  });
});
