const cypress = require('cypress');
const fs = require('fs');
const { defineConfig } = require('cypress');

cypress
    .run({
        browser: 'chrome',
        headed: true,
        spec: [
            `./cypress/e2e/apiTests/coverPhotos/get/getCoverPhotoTests.cy.js`,
            `./cypress/e2e/apiTests/coverPhotos/post/createCoverPhotoTests.cy.js`,
            `./cypress/e2e/apiTests/coverPhotos/put/updateCoverPhotoTests.cy.js`,
            `./cypress/e2e/apiTests/coverPhotos/delete/deleteCoverPhotoTests.cy.js`,
        ],
    })