import { Router } from "express";
import { 
    createPlace, 
    getAllplaces, 
    updatePlace, 
    deletePlace,
    getPlace,
    changeStatusPlace
} from "../controllers/places.controller.js";

const placesRouter = Router();

placesRouter.get('/:id', getPlace);
placesRouter.get('/', getAllplaces);
placesRouter.post('/', createPlace);
placesRouter.patch('/:id/status', changeStatusPlace);
placesRouter.patch('/:id', updatePlace);
placesRouter.delete('/:id', deletePlace);

export default placesRouter;
