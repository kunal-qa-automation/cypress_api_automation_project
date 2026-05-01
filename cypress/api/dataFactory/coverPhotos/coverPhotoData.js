import CoverPhotoDetails from "../../dataObject/coverPhotos/coverPhotoDetails";
import { faker } from '@faker-js/faker';

export default class CoverPhotoData {
    static getData() {
        const coverPhotoDetails = new CoverPhotoDetails()
        coverPhotoDetails.id = 1;
        coverPhotoDetails.idBook = 1;
        coverPhotoDetails.url = "https://placeholdit.imgix.net/~text?txtsize=33&txt=Book 1&w=250&h=350"
        return coverPhotoDetails;
    }

    static getInvalidData() {
        const coverPhotoDetails = new CoverPhotoDetails()
        coverPhotoDetails.id = "Abc",
            coverPhotoDetails.idBook = 1;
        coverPhotoDetails.url = "string"
        return coverPhotoDetails;
    }

    static getDataForUpdate() {
        const coverPhotoDetails = new CoverPhotoDetails()
        coverPhotoDetails.id = 2,
            coverPhotoDetails.idBook = 2;
        coverPhotoDetails.url = faker.internet.url();
        return coverPhotoDetails;
    }

    static getInvalidDataForUpdate() {
        const coverPhotoDetails = new CoverPhotoDetails()
        coverPhotoDetails.id = "tertrtrtrerert",
        coverPhotoDetails.idBook = 2;
        coverPhotoDetails.url = faker.internet.url();
        return coverPhotoDetails;
    }
}
