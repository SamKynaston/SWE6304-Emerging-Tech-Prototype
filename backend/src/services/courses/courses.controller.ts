// Express
import { Request, Response } from "express";

// Type
import { Course } from "@prototype/types";

// Model
import { CourseModel, ModuleModel, AssignmentModel, RoomModel } from "../../models";

export const GET_ALL_COURSES = async ( Req: Request, Res: Response ) => {
    try {
        const courses: Course[] = await CourseModel.findAll({
            include: [
                {
                    model: ModuleModel,
                    as: "modules",

                    include: [
                        {
                            model: AssignmentModel,
                            as: "assignments",

                            include: [
                                {
                                    model: RoomModel,
                                    as: "room"
                                }
                            ]
                        }
                    ]
                }
            ]
        });
        return Res.status(200).json({ body: courses, success: true })
    } catch (exc) {
        console.log(exc)
        return Res.status(500).json({ body: null, success: false })
    }
}