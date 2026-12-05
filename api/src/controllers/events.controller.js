import { getAllEventsOfAllPublishedPlaces, getNumberOfViewsPlace, getTopFiveEvents } from "../services/metrics.service.js";
import { isParamsExiste } from "../validators/params.validator.js"
import { AppError } from '../errors/AppError.js'

export const getAllEventsOfPlace = async (req, res) => {
    isParamsExiste(req, ['id']);

    const placeId = req.params.id
    const { nbrConsultations, nbrRequest } = await getNumberOfViewsPlace(placeId)

    res.status(200).json({
        consulted : nbrConsultations,
        requested : nbrRequest,
    })
}

export const getAllEventsOnXDays = async (req, res) => {
    const { days } = req.query;
    const daysNumber = Number.parseInt(days, 10);

    if(![30, 60, 90].includes(daysNumber)) {
        throw new AppError('La recherche doit inclure 30, 60 ou 90 pour le nombre de jours', {
            status: 400,
            code: 'QUERY_ERROR'
        })
        
    }

    const { nbrConsultations, nbrRequest } = await getAllEventsOfAllPublishedPlaces(daysNumber);

    res.status(200).json({
        consulted : nbrConsultations,
        requested : nbrRequest,
    });
}

export const getTopFiveEventsOfPlace = async (req, res) => {
    const events = await getTopFiveEvents();

    res.status(200).json(events)
}