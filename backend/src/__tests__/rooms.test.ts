import { Request, Response } from "express";
import { GET_ALL_ROOMS } from "../services/rooms/rooms.controller";
import { RoomModel } from "../models";

jest.mock("../models", () => ({
    __esModule: true,

    RoomModel: {
        findAll: jest.fn(),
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
        it("Should return all roles", async () => {
            (RoomModel.findAll as jest.Mock).mockResolvedValue(mockRooms);

            await GET_ALL_ROOMS(mockRequest as Request, mockResponse as Response);
            expect(statusMock).toHaveBeenCalledWith(200);
            expect(jsonMock).toHaveBeenCalledWith({ body: mockRooms, success: true });
        });
    });
})