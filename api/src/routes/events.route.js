import { Router } from "express";
import consultedRouter from "./consulted.route.js";
import requestedRouter from "./requested.route.js";
import { ensureDatabase } from "../middlewares/mongo.middleware.js";
import { getAllEventsOfPlace, getAllEventsOnXDays, getTopFiveEventsOfPlace } from "../controllers/events.controller.js";

const eventsRouter = Router();

eventsRouter.use(ensureDatabase);

eventsRouter.use('/consulted', consultedRouter);
eventsRouter.use('/requested', requestedRouter);

eventsRouter.get('/search', getAllEventsOnXDays);
eventsRouter.get('/topfive', getTopFiveEventsOfPlace);
eventsRouter.get('/:id', getAllEventsOfPlace);

export default eventsRouter;