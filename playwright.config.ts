import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, 'env/.env.qa') }); //Input for env

/**
 * See https://playwright.dev/docs/test-configuration.
 */

export default defineConfig({
  // globalSetup: './global-set.ts', //this way, we won't see login process. use this method need 1 step below in use()
  testDir: './tests',
  
  /* Run tests in files in parallel */
  fullyParallel: false, //true if all test case will run independently
  
  // /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI, //set true if do not wanna use test.only, otherwise set false to allow using test.only
  
  // /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  
  // /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined, // work means an independent browser/
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  
  reporter: [
    // 'always': luôn mở sau khi chạy xong
    // 'on-failure': chỉ tự động mở khi có test bị FAIL (khuyên dùng)
    // 'never': không bao giờ tự mở
    ['html', { open: 'on-failure' }],
    [
      'allure-playwright',
      {
        outputFolder: 'allure-results',
        suiteTitle: true, // Gom nhóm theo tên file/describe
      },
    ],
  ],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    // storageState: './playwright/.auth/auth.json', //for globalSetup
    // screenshot: 'only-on-failure',
    // video: 'retain-on-failure', // use 'retain-on-failure' if expected that recording fail only
    trace: 'on', //only trace viewer if failed, use 'on' to always capturing trace, 
    //use 'retain-on-failure' if expected that recording fail only
    // or on-first-retry
    headless: false,
    //Timeout
    actionTimeout: 10 * 1000,
    navigationTimeout: 10 * 1000,
  }, //end use
  expect: {
  timeout: 2 * 1000,
  }, //end expect

  /* Configure projects for major browsers */
  projects: [
    //Use Project dependency authentication
    // {
    //   name: 'setup',
    //   // testMatch: 'login-orangehrm.setup.ts',
    //   //other way
    //   testMatch: /.*\.setup\.ts/,
    // },
    {
      name: 'api',
      testDir: './tests/api', // Chỉ quét các file trong tests/api
      use: {
        baseURL: process.env.API_BASE_URL || 'https://restful-booker.herokuapp.com',
        extraHTTPHeaders: {
          'Accept': 'application/json',
          'Content-Type': 'application/json', //consider to comment this code if using upload file(multipart), form
          ...(process.env.API_BASIC_AUTH
          ? { Authorization: `Basic ${process.env.API_BASIC_AUTH}` }
          : {}),
        },
      },
    },
    // {
    //   name: 'chromium',
    //   // dependencies: ['setup'],
    //   use: {
    //     // ...devices['Desktop Chrome'], 
    //     viewport: null, // set this for fullscreen belows
    //     launchOptions: {
    //       args: ['--start-maximized'], // Open fullscreen
    //     },
    //     video: 'retain-on-failure',
    //     screenshot: 'only-on-failure'
    //     // storageState: 'playwright/.auth/user-hrm.json', //Use Project dependency authentication
    //   },
    // },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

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
