import { Router } from "express";
import courseRoutes from "./courses.routes";
import { initialiseService } from "../../utils/start.service";
import { sequelize } from "../../utils/start.database";

async function start() {
    await sequelize.authenticate();

    // 
    //  Listener
    //
    const combinedRoutes = Router();
    combinedRoutes.use("/courses", courseRoutes);

    await initialiseService("/v1", combinedRoutes)
}

start()