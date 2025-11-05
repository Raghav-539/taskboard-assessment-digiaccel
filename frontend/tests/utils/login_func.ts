import { Page } from '@playwright/test';

export async function login(page : Page, base: string, email = 'demo@local.com', password = 'demo123') {
  await page.goto(`${base}/login`);
  await page.fill('input[name="email"][placeholder="Enter your email"]', email);
  await page.fill('input[name="password"][placeholder="Enter your password"]', password);
  await page.click('button[type="submit"]');
  await page.waitForURL(`${base}/`);
}
