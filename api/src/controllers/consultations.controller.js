import { addOneConsultationToPlace } from "../services/metrics.service.js";
import { isParamsExiste } from "../validators/params.validator.js";


export const pushEventConsultation = async (req, res) => {
    isParamsExiste(req, ['id']);
    
    await addOneConsultationToPlace(req.params.id);

    res.sendStatus(201);
}