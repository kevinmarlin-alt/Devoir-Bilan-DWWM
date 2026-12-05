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

export const findTopFiveEvents = async (placeIds) => {
    if (placeIds.length === 0) {
        return [];
    }

    const [consultations, requests] = await Promise.all([
        ConsultedPlace.aggregate([
            { $match: { placeId: { $in: placeIds } } },
            { $group: { _id: '$placeId', count: { $sum: 1 } } }
        ]),
        RequestedPlace.aggregate([
            { $match: { placeId: { $in: placeIds } } },
            { $group: { _id: '$placeId', count: { $sum: 1 } } }
        ])
    ]);

    const requestsByPlaceId = new Map(requests.map(({ _id, count }) => [_id, count]));

    return consultations
        .map(({ _id, count }) => ({
            placeId: _id,
            nbrConsultations: count,
            nbrRequest: requestsByPlaceId.get(_id) ?? 0
        }))
        .sort((a, b) =>
            b.nbrRequest / b.nbrConsultations - a.nbrRequest / a.nbrConsultations
            || a.placeId - b.placeId
        )
        .slice(0, 5);
}
