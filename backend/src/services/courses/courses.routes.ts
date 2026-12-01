import Express from "express";
import { GET_ALL_COURSES } from "./courses.controller";

const router = Express.Router();

router.get("/", GET_ALL_COURSES)

export default router;