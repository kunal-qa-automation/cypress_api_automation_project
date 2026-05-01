import CoverPhotoData from "../../../../api/dataFactory/coverPhotos/coverPhotoData";
import createCoverPhotoRequest from "../../../../api/requests/coverPhotos/post/createCoverPhotoRequest";

describe(`Fake Rest API - Cover Photos - Create scenarios`, () => {

    it("create_coverphotos_Success", function () {

        const coverPhotoDetails = CoverPhotoData.getData();

        cy.log('Create cover photos by calling the post fake REST API with valid details.');
        createCoverPhotoRequest.createCoverPhotos(coverPhotoDetails)

        cy.log('Verify that the response status code is 200.');
        cy.get('@CoverPhotosResponse').then((response) => {
            expect(response.status).to.eq(200);
        })

        cy.log('Verify the fields in the response body of the cover photo details.');
        cy.get('@CoverPhotosResponse').then((coverPhotosResponse) => {
            expect(coverPhotosResponse.body.id).to.equal(coverPhotoDetails.id, "Cover photo id is matched.");
            expect(coverPhotosResponse.body.idBook).to.equal(coverPhotoDetails.idBook, "Cover photo id book is matched.");
            expect(coverPhotosResponse.body.url).to.equal(coverPhotoDetails.url, "Cover photo url is matched.");
        })
    })

    it.only("create_coverphotos_Invalid", function () {

        const coverPhotoInvalidDetails = CoverPhotoData.getInvalidData();
        const expectedTitle = `One or more validation errors occurred.`

        cy.log('Create cover photos by calling the post fake REST API with invalid details.');
        createCoverPhotoRequest.createCoverPhotos(coverPhotoInvalidDetails)

        cy.log('Verify that the response status code is 400.');
        cy.get('@CoverPhotosResponse').then((response) => {
            expect(response.status).to.eq(400);
        })

        cy.log(`Verify that an title is ${expectedTitle} when attempting to create cover-photo details using an invalid details.`);
        cy.get('@CoverPhotosResponse').then((coverPhotosResponse) => {
            expect(coverPhotosResponse.body.title).to.equal(expectedTitle, "Title is matched.");
        })
    })

})