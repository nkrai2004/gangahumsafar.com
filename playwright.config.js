import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 45000,
  expect: { timeout: 10000 },
  reporter: [['list']],
  use: { baseURL: process.env.SITE_URL || 'https://nkrai2004.github.io/gangahumsafar.com/', trace: 'retain-on-failure' },
  projects: [
    { name: 'Desktop Chrome', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'Desktop Firefox', use: { ...devices['Desktop Firefox'], viewport: { width: 1366, height: 768 } } },
    { name: 'Desktop Safari', use: { ...devices['Desktop Safari'], viewport: { width: 1440, height: 900 } } },
    { name: 'iPhone 13 Safari', use: { ...devices['iPhone 13'] } },
    { name: 'Pixel 7 Chrome', use: { ...devices['Pixel 7'] } },
    { name: 'iPad Mini Safari', use: { ...devices['iPad Mini'] } }
  ]
});
