const { devices, webkit } = require('@playwright/test');
const { trace } = require('console');

const config = ({
  testDir: './tests',
  timeout: 100 * 1000,
  expect: {
    timeout: 5000,
  },
  reporter: 'html',
  projects: [
    {
      name: 'Chrome',
      use:
      {
        browserName: 'chromium',
        headless:false,
        screenshot: 'on',
        trace: 'retain-on-failure'
      },   
    },
   /*
    {
      name:'safari',
      use:
      {
        browserName:'webkit',
        headless:false,
        screenshot:'on',
        trace:'retain-on-failure',
        ...devices['iPhone 11']
      },
    },*/
  ]

});
module.exports = config
