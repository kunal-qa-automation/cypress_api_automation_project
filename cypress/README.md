# CYPRESSPOC

## Overview

CYPRESSPOC is a Cypress-based test automation framework designed for testing api's. This project implements the swagger rest api's to perform rest api testing.

## Project Structure

```
cypress/
├── api/
|   |── dataFactory/
|   |── dataObjects/
|   |── requests/
├── e2e/
│   ├── apiTests/
|       |── coverPhotos/
|           |── delete/
|           |── get/
|           |── post/
|           |── put/
├── reports/
│   ├── allureReport/
│   ├── mochawesome/
├── runner/
│   ├── runnerRestAPI.js
├── screenshots/
├── support/
│   ├── constants/
|       |── apiUrls.js
│   ├── utilities/
|       |── apiHelpers.js
│   ├── commands.js
```

## Project Setup

### Prerequisites

- Node.js (v14 or later)
- npm

### Installation

1. Install dependencies:
   ```terminal
   npm install
   ```

## Running Tests

### Cypress Tests

1. Open the Cypress Test Runner:
   ```terminal
   npx cypress open
   ```

### Tests

To run api tests, use the following command:
```terminal
node cypress/runner/<specific-test-runner>.js
```
Replace `<specific-test-runner>` with the appropriate test runner file (e.g.,`runnerRestAPI`).

## Reporting
After running the tests, a Allure Report/Mochawesome report will be automatically generated.
1. To see allure report you have to run the command in terminal: "allure serve `<report-folder-path>`" e.g. "allure serve cypress\reports\allureReports"
2. To see mochawesome report you have to run the command in terminal: "start `<report-file-path>`" e.g. "start cypress/reports/mochawesome/mochawesome.html" OR
you can directly run the script from package.json file i.e open:mochawesome (First hover on "open:mochawesome" and click on "Run Script")


## Contributing
1. Clone the repository.
2. Create a new branch for your feature or bug fix.
3. Submit a pull request with a detailed description of your changes.
