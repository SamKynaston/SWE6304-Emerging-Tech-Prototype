// Express
import { Request, Response } from "express";

// Type
import { Room } from "@prototype/types";

// Model
import { RoomModel } from "../../models";

export const GET_ALL_ROOMS = async ( Req: Request, Res: Response ) => {
    try {
        const limit = Req.body.pageLimit
        const page = Req.body.page
        const pageOffset = Req.body.pageOffset

        const { count, rows } = await RoomModel.findAndCountAll({
            limit: limit,
            offset: pageOffset,
            order: [["id", "ASC"]],
        })

        return Res.status(200).json({ body: rows, pagination: { page, limit, total: count, totalPages: Math.ceil(count / limit) }, success: true })
    } catch (exc) {
        return Res.status(500).json({ body: null, success: false })
    }
}