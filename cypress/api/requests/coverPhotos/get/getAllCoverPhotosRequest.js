import ApplicationUrls from "../../../../support/constants/apiUrls";


class GetAllCoverPhotosRequest {

    allCoverPhotos() {
        cy.request({
            method: 'GET',
            url: ApplicationUrls.allCoverPhotos,
            headers: {
                Accept: 'application/json; v=1.0',
            },
            failOnStatusCode: false
        }).then((response) => {
            cy.wrap(response).as('AllCoverPhotosResponse')
        });
    }
}
export default new GetAllCoverPhotosRequest()