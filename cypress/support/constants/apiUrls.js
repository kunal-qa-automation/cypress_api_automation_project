const baseUrl = `https://fakerestapi.azurewebsites.net/api`;

export const ApplicationUrls = {

    //CoverPhotos
    allCoverPhotos: `${baseUrl}/v1/CoverPhotos`,
    coverPhotosById: (id) => `${baseUrl}/v1/CoverPhotos/${id}`,
}

export default ApplicationUrls;