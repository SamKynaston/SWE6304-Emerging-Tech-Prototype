import { Request, Response } from "express";
import { GET_ALL_COURSES } from "../services/courses/courses.controller";
import { CourseModel, ModuleModel } from "../models";

jest.mock("../models", () => ({
    __esModule: true,

    CourseModel: {
        findAndCountAll: jest.fn(),
        findOne: jest.fn(),
        create: jest.fn()
    }
}))

const mockCourses = [
    { id: 1, name: "Computing"},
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
            (CourseModel.findAndCountAll as jest.Mock).mockResolvedValue({
                count: 21,
                rows: mockCourses,
            });

            await GET_ALL_COURSES(mockRequest as Request, mockResponse as Response);

            expect(CourseModel.findAndCountAll).toHaveBeenCalledWith({
                limit: 10,
                offset: 10,
                order: [["id", "ASC"]],
                include: [{ model: ModuleModel, as: "modules" }],
            });
            expect(statusMock).toHaveBeenCalledWith(200);
            expect(jsonMock).toHaveBeenCalledWith({
                body: mockCourses,
                pagination: { page: 2, limit: 10, total: 21, totalPages: 3 },
                success: true,
            });
        });
    });
})