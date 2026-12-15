import Express from "express";
import { GET_TIMETABLE } from "./timetable.controller";

const router = Express.Router();

router.get("/", GET_TIMETABLE)

export default router;