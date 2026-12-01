import { Request, Response } from "express";
import { GET_ALL_COURSES } from "../services/courses/courses.controller";
import { CourseModel } from "../models";

jest.mock("../models", () => ({
    __esModule: true,

    CourseModel: {
        findAll: jest.fn(),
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
        it("Should return all roles", async () => {
            (CourseModel.findAll as jest.Mock).mockResolvedValue(mockCourses);

            await GET_ALL_COURSES(mockRequest as Request, mockResponse as Response);
            expect(statusMock).toHaveBeenCalledWith(200);
            expect(jsonMock).toHaveBeenCalledWith({ body: mockCourses, success: true });
        });
    });
})