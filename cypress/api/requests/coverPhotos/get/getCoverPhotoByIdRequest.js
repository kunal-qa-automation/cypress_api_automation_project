import ApplicationUrls from "../../../../support/constants/apiUrls";


class GetCoverPhotoByIdRequest {

    coverPhotosById(Id) {
        cy.request({
            method: 'GET',
            url: ApplicationUrls.coverPhotosById(Id),
            headers: {
                Accept: 'application/json; v=1.0',
            },
            failOnStatusCode: false
        }).then((response) => {
            cy.wrap(response).as('CoverPhotosByIdResponse')
        });
    }
}
export default new GetCoverPhotoByIdRequest()