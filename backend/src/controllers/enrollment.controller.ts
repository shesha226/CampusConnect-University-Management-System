
import type { Request, Response } from "express";

import * as enrollmentService from "../services/enrollment.service";
import asyncHandler from "../utils/asyncHandler";
import AppError from "../utils/AppError";
import { type ApiResponse } from "../utils/ApiResponse";

// Safely extract route parameters
const getRouteParam = (
  req: Request,
  name: string
): string => {
  const value = req.params[name];

  if (typeof value !== "string") {
    throw new AppError("Invalid route parameter", 400);
  }

  return value;
};

// POST /api/v1/enrollments
export const enrollStudent = asyncHandler(
  async (req: Request, res: Response) => {
    const { studentId, courseId } = req.body;

    if (
      typeof studentId !== "string" ||
      typeof courseId !== "string"
    ) {
      throw new AppError(
        "Student ID and Course ID are required",
        400
      );
    }

    const enrollment = await enrollmentService.enrollStudent(
      studentId,
      courseId
    );

    res.status(201).json({
      success: true,
      message: "Student enrolled successfully",
      data: enrollment,
    } satisfies ApiResponse<typeof enrollment>);
  }
);

// GET /api/v1/enrollments/course/:courseId
export const getEnrollmentsByCourse = asyncHandler(
  async (req: Request, res: Response) => {
    const courseId = getRouteParam(req, "courseId");

    const enrollments =
      await enrollmentService.getEnrollmentsByCourse(courseId);

    res.status(200).json({
      success: true,
      message: "Course enrollments retrieved successfully",
      data: enrollments,
    } satisfies ApiResponse<typeof enrollments>);
  }
);

// GET /api/v1/enrollments/course/:courseId/count
export const getEnrolledStudentCount = asyncHandler(
  async (req: Request, res: Response) => {
    const courseId = getRouteParam(req, "courseId");

    const totalStudents =
      await enrollmentService.getEnrolledStudentCount(courseId);

    res.status(200).json({
      success: true,
      message: "Enrolled student count retrieved successfully",
      data: { totalStudents },
    } satisfies ApiResponse<{ totalStudents: number }>);
  }
);

// GET /api/v1/enrollments/statistics
export const getCourseEnrollmentStatistics = asyncHandler(
  async (_req: Request, res: Response) => {
    const statistics =
      await enrollmentService.getAllCourseEnrollmentStatistics();

    res.status(200).json({
      success: true,
      message: "Course enrollment statistics retrieved successfully",
      data: statistics,
    } satisfies ApiResponse<typeof statistics>);
  }
);
