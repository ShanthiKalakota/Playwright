// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { on } from 'node:cluster';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = {
  testDir: './tests',
  timeout: 12*1000,
  expect : {
  timeout: 10000,
  },
  reporter : 'html',
  use: {
   browserName : "chromium",
   //browserName : "firefox",
   //browserName : "webkit",

    headless : false,
    screenshot:"on",
    trace:'on'
    //'retain-on-failure',
    

  },

};

module.exports = config

