import CoverPhotoDetails from "../../apiRequests/dataObject/coverPhotos/coverPhotoDetails";
import CoverPhotoListDetails from "../../apiRequests/dataObject/coverPhotos/coverPhotoListDetails";

class APIHelpers {
    getCoverPhotoResponseDetails(response) {
        const list = new CoverPhotoListDetails();
        (response.body || []).forEach(item => {
            const details = new CoverPhotoDetails();
            details.id = item.id;
            details.idBook = item.idBook;
            details.url = item.url;
            list.coverPhotoListDetails.push(details);
        });
        return list;
    }
}
export default new APIHelpers();