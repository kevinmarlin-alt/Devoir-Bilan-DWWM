import { ConsultedPlace } from "../models/metrics/ConsultedPlace.js"

export const addConsultation = async (placeId) => {
    return await ConsultedPlace.create({ placeId: placeId })
}
