const { defineConfig } = require('cypress');
import { allureCypress } from "allure-cypress/reporter";

module.exports = defineConfig({
  e2e: {
    retries: {},
    supportFile: 'cypress/support/e2e.js',
    setupNodeEvents(on, config) {
       allureCypress(on, config, {
        resultsDir: "cypress/reports/allureReports",
      });
      require('cypress-mochawesome-reporter/plugin')(on);
      return config;
    },
  },
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    reportDir: 'cypress/reports/mochawesome',
    embeddedScreenshots: true,
    inlineAssets: true,
    saveJson: true,
    charts: true,
    reportPageTitle: 'Cypress Test Report',
    reportFilename: 'mochawesome',
  },
});
