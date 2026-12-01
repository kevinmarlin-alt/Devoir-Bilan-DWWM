import { getNumberOfViewsPlace } from "../services/metrics.service.js";
import { isParamsExiste } from "../validators/params.validator.js"

export const getAllEventsOfPlace = async (req, res) => {
    isParamsExiste(req, ['id']);

    const placeId = req.params.id
    const { nbrConsultations, nbrRequest } = await getNumberOfViewsPlace(placeId)

    res.status(200).json({
        consulted : nbrConsultations,
        requested : nbrRequest,
    })
}