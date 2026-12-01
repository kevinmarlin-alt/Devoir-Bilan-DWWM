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
