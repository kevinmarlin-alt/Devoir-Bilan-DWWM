import { AppError } from "../errors/AppError.js";
import { addConsultation, findNumberOfConsultationsById, findNumberOfRequestById } from "../repositories/metrics.repository.js";
import { findById } from "../repositories/places.repository.js";

export const addOneConsultationToPlace = async (placeId) => {
    const place = await findById(placeId);

    if (!place) {
        throw new AppError('Le lieu demandé n’existe pas.', {
            status: 404,
            code: 'PLACE_NOT_FOUND'
        });
    }

    await addConsultation(placeId);
}

export const getNumberOfViewsPlace = async (placeId) => {
    const nbrConsultations = await findNumberOfConsultationsById(placeId)
    const nbrRequest = await findNumberOfRequestById(placeId)
    // const place = await findById(placeId);

    // if (!place) {
    //     throw new AppError('Le lieu demandé n’existe pas.', {
    //         status: 404,
    //         code: 'PLACE_NOT_FOUND'
    //     });
    // }

    // const consulted = await getAllConsultedOfPlace(placeId)
    return {nbrConsultations, nbrRequest};
}
