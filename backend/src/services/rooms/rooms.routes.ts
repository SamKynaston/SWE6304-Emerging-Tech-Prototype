import Express from "express";
import { GET_ALL_ROOMS } from "./rooms.controller";
import { PARSE_PAGINATION } from "../../middleware/pages.middleware";

const router = Express.Router();

router.get("/", PARSE_PAGINATION, GET_ALL_ROOMS)

export default router;