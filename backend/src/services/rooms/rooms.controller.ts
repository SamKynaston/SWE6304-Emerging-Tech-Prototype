// Express
import { Request, Response } from "express";

// Type
import { Room } from "@prototype/types";

// Model
import { RoomModel } from "../../models";

export const GET_ALL_ROOMS = async ( Req: Request, Res: Response ) => {
    try {
        const rooms: Room[] = await RoomModel.findAll();
        return Res.status(200).json({ body: rooms, success: true })
    } catch (exc) {
        console.log(exc)
        return Res.status(500).json({ body: null, success: false })
    }
}