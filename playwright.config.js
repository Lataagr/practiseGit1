// @ts-check
import { defineConfig, devices } from '@playwright/test';

/** 
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  timeout:40*1000, // global timeout 40 sec
  expect : {
    timeout: 5000,  // 5 seconds for assertion timeout
  },
  
  use: {
    browserName :'chromium',
    headless: false
    
  },

 


 
});
module.exports = config

