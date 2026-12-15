import Express from "express";
import { GET_TIMETABLE } from "./timetable.controller";
import { IS_USER_AUTHENTICATED } from "../../middleware/validate.middleware";

const router = Express.Router();

router.get("/", IS_USER_AUTHENTICATED, GET_TIMETABLE)

export default router;