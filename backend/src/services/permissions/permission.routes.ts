import Express from "express";
import { GET_ALL_ROLES, GET_ROLE } from "./permissions.controller";
import { PARSE_PAGINATION } from "../../middleware/pages.middleware";

const router = Express.Router();

router.get("/:id", GET_ROLE)
router.get("/", PARSE_PAGINATION, GET_ALL_ROLES)

export default router;