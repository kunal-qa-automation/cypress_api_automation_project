import applicationUrls from "../../../../support/constants/apiUrls";
class DeleteCoverPhotoRequest {
    deleteCoverPhotos(id) {
        cy.request({
            method: 'DELETE',
            url: applicationUrls.coverPhotosById(id),
            headers: {
                'Accept': '*/*'
            },
            failOnStatusCode: false
        }).then((response) => {
            cy.wrap(response).as('DeleteCoverPhotoResponse')
        });
    }
}
export default new DeleteCoverPhotoRequest()