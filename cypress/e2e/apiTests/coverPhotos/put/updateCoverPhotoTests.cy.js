import coverPhotoData from "../../../../api/dataFactory/coverPhotos/coverPhotoData";
import updateCoverPhotoRequest from "../../../../api/requests/coverPhotos/put/updateCoverPhotoRequest";

describe(`Fake Rest API - Cover Photos - Update scenarios`, () => {

    it("update_coverphotos_Sucess", function () {

        const updateCoverPhotoDetails = coverPhotoData.getDataForUpdate();

        cy.log('Update cover photo by calling the PUT fake REST API with valid details.');
        updateCoverPhotoRequest.updateCoverPhotos(updateCoverPhotoDetails)

        cy.log('Verify that the response status code is 200.');
        cy.get('@UpdatedCoverPhotoResponse').then((response) => {
            expect(response.status).to.eq(200);
        })

        cy.log('Verify the fields in the response body of the cover photo details.');
        cy.get('@UpdatedCoverPhotoResponse').then((updatedCoverPhotoResponse) => {
            expect(updatedCoverPhotoResponse.body.id).to.equal(updateCoverPhotoDetails.id, "Cover photo id is matched.");
            expect(updatedCoverPhotoResponse.body.idBook).to.equal(updateCoverPhotoDetails.idBook, "Cover photo id book is matched.");
            expect(updatedCoverPhotoResponse.body.url).to.equal(updateCoverPhotoDetails.url, "Cover photo url is matched.");
        })
    })

    it("update_coverphotos_Invalid", function () {

        const coverPhotoInvalidDetails = coverPhotoData.getInvalidDataForUpdate()
        const expectedTitle = `One or more validation errors occurred.`

        cy.log('Update cover photo by calling the PUT fake REST API with invalid details.');
        updateCoverPhotoRequest.updateCoverPhotos(coverPhotoInvalidDetails)

        cy.log('Verify that the response status code is 400.');
        cy.get('@UpdatedCoverPhotoResponse').then((updatedCoverPhotoResponse) => {
            expect(updatedCoverPhotoResponse.status).to.eq(400);
        })

        cy.log(`Verify that the title is ${expectedTitle} when attempting to update cover-photo details using an invalid details.`);
        cy.get('@UpdatedCoverPhotoResponse').then((updatedCoverPhotoResponse) => {
            expect(updatedCoverPhotoResponse.body.title).to.equal(expectedTitle, "Title is matched.");
        })
    })

})