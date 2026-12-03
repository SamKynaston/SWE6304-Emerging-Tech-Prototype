import Express from "express";
import { GET_ALL_COURSES } from "./courses.controller";
import { PARSE_PAGINATION } from "../../middleware/pages.middleware";

const router = Express.Router();

router.get("/", PARSE_PAGINATION, GET_ALL_COURSES)

export default router;