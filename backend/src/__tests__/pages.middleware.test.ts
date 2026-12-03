import { Request, Response, NextFunction } from "express";
import { PARSE_PAGINATION } from "../middleware/pages.middleware";

describe("PARSE_PAGINATION", () => {
    it("initializes the request body when parsing pagination for a GET request", async () => {
        const req = {
            query: { page: "2", limit: "5" },
            body: undefined,
        } as unknown as Request;
        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as unknown as Response;
        const next = jest.fn() as NextFunction;

        await PARSE_PAGINATION(req, res, next);

        expect(req.body).toEqual({ page: 2, pageOffset: 5, pageLimit: 5 });
        expect(next).toHaveBeenCalledTimes(1);
        expect(res.status).not.toHaveBeenCalled();
    });
});
