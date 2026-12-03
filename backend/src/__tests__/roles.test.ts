import { GET_ALL_ROLES, GET_ROLE } from "../services/permissions/permissions.controller";
import { Request, Response } from "express";
import { PermissionModel, RoleModel } from "../models";

jest.mock("../models", () => ({
    __esModule: true,

    RoleModel: {
        findAndCountAll: jest.fn(),
        findOne: jest.fn(),
        create: jest.fn()
    },
    PermissionModel: {},
}))

const mockRoles = [
    { id: 0, name: "Root"},
    { id: 1, name: "User" },
    { id: 2, name: "Admin" },
]

describe("Roles Controller", () => {
    let mockRequest: Partial<Request>;
    let mockResponse: Partial<Response>;
    let statusMock: jest.Mock;
    let jsonMock: jest.Mock;
    let sendMock: jest.Mock;

    beforeEach(() => {
        jest.clearAllMocks();

        jsonMock = jest.fn().mockReturnValue({});
        sendMock = jest.fn().mockReturnValue({});
        statusMock = jest.fn().mockReturnThis();
        
        mockResponse = {
            status: statusMock,
            json: jsonMock,
            send: sendMock
        }

        mockRequest = {
            params: {},
            body: {}
        };
    });

    describe("GET_ALL_ROLES", () => {
        it("returns the requested page of roles", async () => {
            mockRequest.body = { page: 2, pageLimit: 10, pageOffset: 10 };
            (RoleModel.findAndCountAll as jest.Mock).mockResolvedValue({
                count: 21,
                rows: mockRoles,
            });

            await GET_ALL_ROLES(mockRequest as Request, mockResponse as Response);

            expect(RoleModel.findAndCountAll).toHaveBeenCalledWith({
                limit: 10,
                offset: 10,
                order: [["id", "ASC"]],
                include: [{ model: PermissionModel, as: "permissions" }],
            });
            expect(statusMock).toHaveBeenCalledWith(200);
            expect(jsonMock).toHaveBeenCalledWith({
                body: mockRoles,
                pagination: { page: 2, limit: 10, total: 21, totalPages: 3 },
                success: true,
            });
        });
    });

    describe("GET_ROLE", () => {
        it("Should return a specified role", async () => {
            (RoleModel.findOne as jest.Mock).mockResolvedValue(mockRoles[0]);

            mockRequest.params = { id: "0" };

            await GET_ROLE(mockRequest as Request, mockResponse as Response);
            expect(statusMock).toHaveBeenCalledWith(200);
            expect(jsonMock).toHaveBeenCalledWith({ body: mockRoles[0], success: true });
        });
    });
})