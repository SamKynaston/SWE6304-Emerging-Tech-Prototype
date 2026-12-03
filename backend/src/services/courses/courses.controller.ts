// Express
import { Request, Response } from "express";

// Type
import { Course } from "@prototype/types";

// Model
import { CourseModel, ModuleModel, AssignmentModel } from "../../models";

export const GET_ALL_COURSES = async ( Req: Request, Res: Response ) => {
    try {
        const limit = Req.body.pageLimit
        const page = Req.body.page
        const pageOffset = Req.body.pageOffset

        const { count, rows } = await CourseModel.findAndCountAll({
            limit: limit,
            offset: pageOffset,
            order: [["id", "ASC"]],
            include: [
                {
                    model: ModuleModel,
                    as: "modules",
                }
            ]
        })

        return Res.status(200).json({ body: rows, pagination: { page, limit, total: count, totalPages: Math.ceil(count / limit) }, success: true })
    } catch (exc) {
        return Res.status(500).json({ body: null, success: false })
    }
}