import { Router } from "express";
import consultedRouter from "./consulted.route.js";
import requestedRouter from "./requested.route.js";
import { ensureDatabase } from "../middlewares/mongo.middleware.js";

const eventsRouter = Router();

eventsRouter.use(ensureDatabase);

eventsRouter.use('/consulted', consultedRouter);
eventsRouter.use('/requested', requestedRouter);

export default eventsRouter;