// @ts-check
import { defineConfig, devices } from '@playwright/test';
import AllureReporter from 'allure-playwright';


export default defineConfig({
  testDir: './tests',

  //fullyParallel: true,
  reporter:[ ['html'],['allure-playwright']],
  retries: 1,

  timeout: 30 * 1000,
  expect: {
    timeout: 10 * 1000,
  },
  use: {
    //storageState:"state.json",
    trace: 'on',
    browserName: 'chromium',
    headless: false,
    screenshot: 'on',
    navigationTimeout: 5 * 1000,
    actionTimeout: 10 * 1000,

  },

  projects: [
    {
      name: 'chromium',

      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ]


});

