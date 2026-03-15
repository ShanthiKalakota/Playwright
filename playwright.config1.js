// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { on } from 'node:cluster';


/** Package.json configuration
 *  "webTests": "npx playwright test --grep @Web",
    "APITests": "npx playwright test --grep @API",
    "SafariNewConfig": "npx playwright test --config playwright.config1.js --project=safari"
 * 
 * @see https://playwright.dev/docs/test-configuration
 * 
 * 
 */
const config = {
  testDir: './tests',
   retries :1,
  workers: 3,
  /* Maximum time one test can run for. */
  //10-

  timeout: 12*1000,
  expect : {
  timeout: 10000,
  },
  reporter : 'html',
  projects : [
    {
      name : 'safari',
      use: {

        browserName : 'webkit',
        headless : true,
        screenshot : 'off',
        trace : 'on',//off,on 
        ...devices['iPhone 11'],    
      }

    },
    {
      name : 'chrome',
      use: {

        browserName : 'chromium',
        headless : false,
        screenshot : 'on',
        video: 'retain-on-failure',
        ignoreHttpsErrors:true,
        permissions:['geolocation'],
        
        trace : 'on',//off,on
       // ...devices['']
     //   viewport : {width:720,height:720}
         }

    }
    ]

};

module.exports = config

