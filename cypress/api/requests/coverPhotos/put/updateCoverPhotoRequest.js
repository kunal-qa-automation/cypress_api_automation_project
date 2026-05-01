import applicationUrls from "../../../../support/constants/apiUrls";


class UpdateCoverPhotoRequest {

    updateCoverPhotos(body) {
        cy.request({
            method: 'PUT',
            url: applicationUrls.coverPhotosById(body.id),
            headers: {
              'Content-Type': 'application/json; v=1.0',
            },
             body: body,
            failOnStatusCode: false
        }).then((response) => {
            cy.wrap(response).as('UpdatedCoverPhotoResponse')
        });
    }
}
export default new UpdateCoverPhotoRequest()