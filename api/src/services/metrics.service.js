import { AppError } from "../errors/AppError.js";
import { addConsultation, countConsultationsForPlacesSince, countRequestsForPlacesSince, findNumberOfConsultationsById, findNumberOfRequestById, findTopFiveEvents } from "../repositories/metrics.repository.js";
import { findAllPublished, findById } from "../repositories/places.repository.js";
import { getAllPublishedPlaces } from "./places.service.js";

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

    return {nbrConsultations, nbrRequest};
}

export const getAllEventsOfAllPublishedPlaces = async (daysNumber) => {
    const publishedPlaces = await getAllPublishedPlaces();
    const placeIds = publishedPlaces.map((place) => place.placeId);

    if (placeIds.length === 0) {
        return { nbrConsultations: 0, nbrRequest: 0 };
    }

    const since = new Date(Date.now() - daysNumber * 24 * 60 * 60 * 1000);
    const [nbrConsultations, nbrRequest] = await Promise.all([
        countConsultationsForPlacesSince(placeIds, since),
        countRequestsForPlacesSince(placeIds, since)
    ]);

    return { nbrConsultations, nbrRequest };
}

export const getTopFiveEvents = async () => {
    const publishedPlaces = await findAllPublished();
    const placesIdPublished = publishedPlaces.map(place => place.placeId);

    const topFive = await findTopFiveEvents(placesIdPublished);

    return topFive.map(event => {
        const place = publishedPlaces.find(place => place.placeId === event.placeId);

        return {
            placeId: place.placeId,
            name: place.name,
            consulted: event.nbrConsultations,
            requested: event.nbrRequest
        };
    });
}
