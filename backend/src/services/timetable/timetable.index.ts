import { Router } from "express";
import courseRoutes from "./timetable.routes";
import { initialiseService } from "../../utils/start.service";
import { sequelize } from "../../utils/start.database";

async function start() {
    await sequelize.authenticate();

    // 
    //  Listener
    //
    const combinedRoutes = Router();
    combinedRoutes.use("/timetable", courseRoutes);

    await initialiseService("/v1", combinedRoutes)
}

start()