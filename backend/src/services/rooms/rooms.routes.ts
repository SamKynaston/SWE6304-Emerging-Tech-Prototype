import Express from "express";
import { GET_ALL_ROOMS } from "./rooms.controller";

const router = Express.Router();

router.get("/", GET_ALL_ROOMS)

export default router;