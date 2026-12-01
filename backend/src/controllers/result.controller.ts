
import { Request, Response, NextFunction } from "express";

import * as resultService from "../services/result.service";
import ApiResponse from "../utils/ApiResponse";

// Create Result
export const createResultController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await resultService.createResultService(req.body);

    return res.status(201).json(
      new ApiResponse(201, result, "Result created successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Get All Results
export const getAllResultsController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const results = await resultService.getAllResultsService();

    return res.status(200).json(
      new ApiResponse(200, results, "Results retrieved successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Get Result By ID
export const getResultByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await resultService.getResultByIdService(
      req.params.id as string
    );

    return res.status(200).json(
      new ApiResponse(200, result, "Result retrieved successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Get Results By Student
export const getResultsByStudentController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const results = await resultService.getResultsByStudentService(
      req.params.studentId as string
    );

    return res.status(200).json(
      new ApiResponse(200, results, "Student results retrieved successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Get Results By Course
export const getResultsByCourseController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const results = await resultService.getResultsByCourseService(
      req.params.courseId as string
    );

    return res.status(200).json(
      new ApiResponse(200, results, "Course results retrieved successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Update Result
export const updateResultController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await resultService.updateResultService(
      req.params.id as string,
      req.body
    );

    return res.status(200).json(
      new ApiResponse(200, result, "Result updated successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Delete Result
export const deleteResultController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    await resultService.deleteResultService(req.params.id as string);

    return res.status(200).json(
      new ApiResponse(200, null, "Result deleted successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Publish Result
export const publishResultController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await resultService.publishResultService(
      req.params.id as string
    );

    return res.status(200).json(
      new ApiResponse(200, result, "Result published successfully")
    );
  } catch (error) {
    next(error);
  }
};
