import applicationUrls from "../../../../support/constants/apiUrls";


class CreateCoverPhotoRequest {

    createCoverPhotos(body) {
        cy.request({
            method: 'POST',
            url: applicationUrls.allCoverPhotos,
            headers: {
              'Content-Type': 'application/json; v=1.0',
            },
             body: body,
            failOnStatusCode: false
        }).then((response) => {
            cy.wrap(response).as('CoverPhotosResponse')
        });
    }
}
export default new CreateCoverPhotoRequest()