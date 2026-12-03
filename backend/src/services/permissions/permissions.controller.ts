// Express
import { Request, Response } from "express";

// Type
import { Role } from "@prototype/types";

// Model
import { RoleModel, PermissionModel } from "../../models";

export const GET_ALL_ROLES = async ( Req: Request, Res: Response ) => {
    try {
        const limit = Req.body.pageLimit
        const page = Req.body.page
        const pageOffset = Req.body.pageOffset

        const { count, rows } = await RoleModel.findAndCountAll({
            limit: limit,
            offset: pageOffset,
            order: [["id", "ASC"]],
            include: [
                {
                    model: PermissionModel,
                    as: "permissions"
                }
            ]
        })

        return Res.status(200).json({ body: rows, pagination: { page, limit, total: count, totalPages: Math.ceil(count / limit) }, success: true })
    } catch (exc) {
        return Res.status(500).json({ body: null, success: false })
    }
}

export const GET_ROLE = async ( Req: Request, Res: Response ) => {
    try {
        if (!Req.params.id) {
            Error("ID not specified")
        }

        const role: Role = await RoleModel.findOne({
            where: {
                id: Number(Req.params.id)
            },
            
            include: [
                {
                    model: PermissionModel,
                    as: "permissions"
                }
            ],

            rejectOnEmpty: true,
        });

        return Res.status(200).json({ body: role, success: true })
    } catch (exc) {
        console.log(exc)
        return Res.status(500).json({ body: null, success: false })
    }
}