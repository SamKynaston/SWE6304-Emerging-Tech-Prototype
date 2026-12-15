// Express
import { Request, Response } from "express";

export const GET_TIMETABLE = async ( Req: Request, Res: Response ) => {
    try {
        return Res.status(200).json({ success: true })
    } catch (exc) {
        return Res.status(500).json({ success: false })
    }
}