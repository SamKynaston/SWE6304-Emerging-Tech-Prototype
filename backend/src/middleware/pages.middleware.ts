import { Request, Response, NextFunction } from "express";

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 20;

const parsePageInteger = (value: unknown, fallback: number) => {
    if (value === undefined) return fallback;
    if (typeof value !== "string" || !/^[1-9]\d*$/.test(value)) return undefined;

    const parsed = Number(value);
    return Number.isSafeInteger(parsed) ? parsed : undefined;
};

export const PARSE_PAGINATION = async ( req: Request, res: Response, next: NextFunction ) => {
    try {
        const page = parsePageInteger(req.query.page, DEFAULT_PAGE);
        const limit = parsePageInteger(req.query.limit, DEFAULT_LIMIT);

        if (page === undefined || limit === undefined || limit > MAX_LIMIT) {
            return res.status(400).json({ success: false, message: "Invalid page or limit." });
        }

        req.body = req.body ?? {};
        req.body.page = page
        req.body.pageOffset = (page - 1) * limit;
        req.body.pageLimit = limit

        next();
    } catch (err) {
        console.log(err)
        res.status(401).json({ body: "", success: false });
    }
}