import coverPhotoData from "../../../../api/dataFactory/coverPhotos/coverPhotoData";
import getAllCoverPhotosRequest from "../../../../api/requests/coverPhotos/get/getAllCoverPhotosRequest";
import getCoverPhotosByIdRequest from "../../../../api/requests/coverPhotos/get/getCoverPhotoByIdRequest";

describe(`Fake Rest API - Cover Photos - Get scenarios`, () => {

    it("get_all_ coverphotos_Success", function () {

        cy.log('Get all cover photos by calling the fake REST API.');
        getAllCoverPhotosRequest.allCoverPhotos();

        cy.log('Verify that the response status code is 200.');
        cy.get('@AllCoverPhotosResponse').then((response) => {
            expect(response.status).to.eq(200);
        })

        cy.log('Verify that all fields in the cover photos response body are not null.');
        cy.get('@AllCoverPhotosResponse').then((allCoverPhotosResponse) => {
            allCoverPhotosResponse.body.forEach((coverPhoto, i) => {
                expect(coverPhoto.id, `id at index ${i}`).to.not.be.null
                expect(coverPhoto.idBook, `idBook at index ${i}`).to.not.be.null
                expect(coverPhoto.url, `url at index ${i}`).to.not.be.null
            })
        })
    })

    it("get_coverphotos_by_ID", function () {

        const coverPhotoDetails = coverPhotoData.getData();

        cy.log(`Get single cover photo details by calling the fake REST API with an valid ID:${coverPhotoDetails.id}`);
        getCoverPhotosByIdRequest.coverPhotosById(coverPhotoDetails.id);

        cy.log('Verify that the response status code is 200.');
        cy.get('@CoverPhotosByIdResponse').then((response) => {
            expect(response.status).to.eq(200);
        })

        cy.log('Verify the fields in the response body of the cover photo details.');
        cy.get('@CoverPhotosByIdResponse').then((coverPhotosByIdResponse) => {
            expect(coverPhotosByIdResponse.body.id).to.equal(coverPhotoDetails.id, "Cover photo id is matched.");
            expect(coverPhotosByIdResponse.body.idBook).to.equal(coverPhotoDetails.idBook, "Cover photo id book is matched.");
            expect(coverPhotosByIdResponse.body.url).to.equal(coverPhotoDetails.url, "Cover photo url is matched.");
        })
    })

    it("get_coverphotos_Invalid", function () {

        const invalidId = 'qa'
        const expectedError = `The value '${invalidId}' is not valid.`
        const expectedTitle = `One or more validation errors occurred.`

        cy.log(`Get single cover photo details by calling the fake REST API with an invalid ID:${invalidId}`);
        getCoverPhotosByIdRequest.coverPhotosById(invalidId);

        cy.log('Verify that the response status code is 400.');
        cy.get('@CoverPhotosByIdResponse').then((response) => {
            expect(response.status).to.eq(400);
        })

        cy.log('Verify that an error is received when attempting to retrieve cover-photo details using an invalid ID.');
        cy.get('@CoverPhotosByIdResponse').then((coverPhotosByIdResponse) => {
            expect(coverPhotosByIdResponse.body.errors.id[0]).to.equal(expectedError, "Error is matched.");
            expect(coverPhotosByIdResponse.body.title).to.equal(expectedTitle, "Title is matched.");
        })
    })

    it("get_coverphotos_NotExists", function () {

        const invalidId = 50000
        const expectedTitle = `Not Found`

        cy.log(`Get single cover photo details by calling the fake REST API with an invalid ID:${invalidId}`);
        getCoverPhotosByIdRequest.coverPhotosById(invalidId);

        cy.log('Verify that the response status code is 400.');
        cy.get('@CoverPhotosByIdResponse').then((response) => {
            expect(response.status).to.eq(404);
        })

        cy.log('Verify that an error is received when attempting to retrieve cover-photo details using an invalid ID.');
        cy.get('@CoverPhotosByIdResponse').then((coverPhotosByIdResponse) => {
            expect(coverPhotosByIdResponse.body.title).to.equal(expectedTitle, "Title is matched.");
        })
    })
})