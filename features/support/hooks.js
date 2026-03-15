const {After,Before,Status} = require('@cucumber/cucumber');
const POManager = require('../../PageObjects/POManager');
const playwright = require('playwright');

//Before will run before every scenario
Before(async function () {
  // This hook will be executed before all scenarios
    this.browser = await playwright.chromium.launch({
        headless:false
    });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
    this.pomanager = new POManager(this.page);
});

const {AfterStep, BeforeStep} = require('@cucumber/cucumber');

BeforeStep(function () {
  // This hook will be executed before all steps in a scenario with tag @foo
});

AfterStep(async function ({result}) {
  // This hook will be executed after all steps, and take a screenshot on step failure
  if (result.status === Status.FAILED) {
    await this.page.screenshot({path: 'screenshot1.png'});
  }
});

After(function(){
//will execute after every scenario- delete cookies or teardown data
    console.log("Last step to execute");
})
