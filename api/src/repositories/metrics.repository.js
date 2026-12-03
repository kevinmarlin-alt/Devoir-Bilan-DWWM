import { ConsultedPlace } from "../models/metrics/ConsultedPlace.js"
import { RequestedPlace } from "../models/metrics/RequestedPlace.js";

export const addConsultation = async (placeId) => {
    return await ConsultedPlace.create({ placeId: placeId })
}

export const findNumberOfConsultationsById = async (placeId) => {
    return await ConsultedPlace.countDocuments({ placeId: placeId });
}

export const findNumberOfRequestById = async (placeId) => {
    return await RequestedPlace.countDocuments({ placeId: placeId });
}

export const countConsultationsForPlacesSince = async (placeIds, since) => {
    return await ConsultedPlace.countDocuments({
        placeId: { $in: placeIds },
        createdAt: { $gte: since }
    });
}

export const countRequestsForPlacesSince = async (placeIds, since) => {
    return await RequestedPlace.countDocuments({
        placeId: { $in: placeIds },
        createdAt: { $gte: since }
    });
}
