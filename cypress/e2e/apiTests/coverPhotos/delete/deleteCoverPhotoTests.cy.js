import coverPhotoData from "../../../../api/dataFactory/coverPhotos/coverPhotoData";
import deleteCoverPhotoRequest from "../../../../api/requests/coverPhotos/delete/deleteCoverPhotoRequest";

describe(`Fake Rest API - Cover Photos - Delete scenarios`, () => {

    it("delete_coverphotos_Sucess", function () {

        const deleteCoverPhotoDetails = coverPhotoData.getData();

        cy.log('Delete cover photo by calling the Delete fake REST API with valid details.');
        deleteCoverPhotoRequest.deleteCoverPhotos(deleteCoverPhotoDetails.id)

        cy.log('Verify that the response status code is 200.');
        cy.get('@DeleteCoverPhotoResponse').then((response) => {
            expect(response.status).to.eq(200);
        })

        cy.log('Verify the response body of the cover photo details is empty.');
        cy.get('@DeleteCoverPhotoResponse').then((deletedCoverPhotoResponse) => {
            expect(deletedCoverPhotoResponse.body).to.be.empty
        })
    })

    it("delete_coverphotos_Invalid", function () {

        const invalidId = 4444447789456;
        const expectedTitle = `One or more validation errors occurred.`

        cy.log('Delete cover photo by calling the Delete fake REST API with invalid details.');
        deleteCoverPhotoRequest.deleteCoverPhotos(invalidId)

        cy.log('Verify that the response status code is 400.');
        cy.get('@DeleteCoverPhotoResponse').then((response) => {
            expect(response.status).to.eq(400);
        })

        cy.log(`Verify that an title is ${expectedTitle} when attempting to delete cover-photo details using an invalid details.`);
        cy.get('@DeleteCoverPhotoResponse').then((deletedCoverPhotoResponse) => {
            expect(deletedCoverPhotoResponse.body.title).to.equal(expectedTitle, "Title is matched.");
        })
    })
})