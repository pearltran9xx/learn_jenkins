import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
// timestamp format: 2026-11-15_13-53-00
const timestamp = new Date()
  .toISOString()
  .replace(/T/, '_')
  .replace(/:/g, '-')
  .slice(0, 19);

export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: false, //true if all test case will run independently
  // /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI, //set true if do not wanna use test.only, otherwise set false to allow using test.only
  // /* Retry on CI only */
  retries: process.env.CI ? 2 : 1,
  // /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined, // work means an independent browser/
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  
  reporter: [
    // 'always': luôn mở sau khi chạy xong
    // 'on-failure': chỉ tự động mở khi có test bị FAIL (khuyên dùng)
    // 'never': không bao giờ tự mở
    ['html', { open: 'on-failure' , outputFolder: `playwright-report/report-${timestamp}`,}]
  ],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    screenshot: 'only-on-failure',
    video: 'retain-on-failure', // use 'retain-on-failure' if expected that recording fail only
    trace: 'retain-on-failure', //only trace viewer if failed, use 'on' to always capturing trace, 
    //use 'retain-on-failure' if expected that recording fail only
    // or on-first-retry
    headless: false,
    //Timeout
    actionTimeout: 5 * 1000,
    navigationTimeout: 5 * 1000,
  }, //end use
  expect: {
  timeout: 2 * 1000,
  }, //end expect

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: {
        // ...devices['Desktop Chrome'], 
        viewport: null, // set this for fullscreen belows
        launchOptions: {
          args: ['--start-maximized'], // Open fullscreen
        },
      },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ], //end projects

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
