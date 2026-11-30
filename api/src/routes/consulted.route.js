import { Router } from "express";
import { pushEventConsultation } from "../controllers/consultations.controller.js";

const consultedRouter = Router();

consultedRouter.post('/:id', pushEventConsultation);

export default consultedRouter;