import { AppError } from "../errors/AppError.js";
import { addConsultation } from "../repositories/metrics.repository.js";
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