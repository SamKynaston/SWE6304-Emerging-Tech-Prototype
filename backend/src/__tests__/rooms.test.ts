import { Request, Response } from "express";
import { GET_ALL_ROOMS } from "../services/rooms/rooms.controller";
import { RoomModel } from "../models";

jest.mock("../models", () => ({
    __esModule: true,

    RoomModel: {
        findAndCountAll: jest.fn(),
        findOne: jest.fn(),
        create: jest.fn()
    }
}))

const mockRooms = [
    { 
        id: 1,
        name: "University Building 2.02",
        notes: ["Nicky's room."],
        capacity: 24,
        science_lab: false,
        computer_lab: true,
    },
]

describe("Courses Controller", () => {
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

    describe("GET_ALL_COURSES", () => {
        it("returns the requested page of courses", async () => {
            mockRequest.body = { page: 2, pageLimit: 10, pageOffset: 10 };
            (RoomModel.findAndCountAll as jest.Mock).mockResolvedValue({
                count: 21,
                rows: mockRooms,
            });

            await GET_ALL_ROOMS(mockRequest as Request, mockResponse as Response);

            expect(RoomModel.findAndCountAll).toHaveBeenCalledWith({
                limit: 10,
                offset: 10,
                order: [["id", "ASC"]],
            });
            expect(statusMock).toHaveBeenCalledWith(200);
            expect(jsonMock).toHaveBeenCalledWith({
                body: mockRooms,
                pagination: { page: 2, limit: 10, total: 21, totalPages: 3 },
                success: true,
            });
        });
    });
})