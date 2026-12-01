

import mongoose from "mongoose";

import * as resultRepository from "../repositories/result.repository";
import * as studentRepository from "../repositories/student.repository";
import * as courseRepository from "../repositories/course.repository";

import AppError from "../utils/AppError";

// Create a new result
export const createResultService = async (data: {
  student: string;
  course: string;
  academicYear: string;
  semester: number;
  marks: number;
  grade: string;
  gpa: number;
}) => {
  // Validate Student ID
  if (!mongoose.Types.ObjectId.isValid(data.student)) {
    throw new AppError("Invalid student ID", 400);
  }

  // Validate Course ID
  if (!mongoose.Types.ObjectId.isValid(data.course)) {
    throw new AppError("Invalid course ID", 400);
  }

  // Check whether student exists
  const student = await studentRepository.findStudentById(
    data.student
  );

  if (!student) {
    throw new AppError("Student not found", 404);
  }

  // Check whether course exists
  const course = await courseRepository.findCourseById(
    data.course
  );

  if (!course) {
    throw new AppError("Course not found", 404);
  }

  // Check duplicate result
  const existingResult = await resultRepository.findExistingResult(
    data.student,
    data.course,
    data.academicYear,
    data.semester
  );

  if (existingResult) {
    throw new AppError(
      "Result already exists for this student and course",
      409
    );
  }

  try {
    return await resultRepository.createResult({
      student: new mongoose.Types.ObjectId(data.student),
      course: new mongoose.Types.ObjectId(data.course),
      academicYear: data.academicYear,
      semester: data.semester,
      marks: data.marks,
      grade: data.grade,
      gpa: data.gpa,
    });
  } catch (error: any) {
    // Handle duplicate index error
    if (error.code === 11000) {
      throw new AppError("Result already exists", 409);
    }

    throw error;
  }
};

// Get all results
export const getAllResultsService = async () => {
  return resultRepository.findAllResults();
};

// Get result by ID
export const getResultByIdService = async (id: string) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid result ID", 400);
  }

  const result = await resultRepository.findResultById(id);

  if (!result) {
    throw new AppError("Result not found", 404);
  }

  return result;
};

// Get results by student
// Only published results are returned
export const getResultsByStudentService = async (
  studentId: string
) => {
  if (!mongoose.Types.ObjectId.isValid(studentId)) {
    throw new AppError("Invalid student ID", 400);
  }

  const student = await studentRepository.findStudentById(
    studentId
  );

  if (!student) {
    throw new AppError("Student not found", 404);
  }

  return resultRepository.findResultsByStudent(
    studentId,
    true
  );
};

// Get results by course
export const getResultsByCourseService = async (
  courseId: string
) => {
  if (!mongoose.Types.ObjectId.isValid(courseId)) {
    throw new AppError("Invalid course ID", 400);
  }

  const course = await courseRepository.findCourseById(courseId);

  if (!course) {
    throw new AppError("Course not found", 404);
  }

  return resultRepository.findResultsByCourse(courseId);
};

// Update result
export const updateResultService = async (
  id: string,
  data: {
    marks?: number;
    grade?: string;
    gpa?: number;
    academicYear?: string;
    semester?: number;
  }
) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid result ID", 400);
  }

  const result = await resultRepository.findResultById(id);

  if (!result) {
    throw new AppError("Result not found", 404);
  }

  if (result.status === "published") {
    throw new AppError(
      "Published results cannot be updated",
      403
    );
  }

  return resultRepository.updateResult(id, data);
};

// Delete result
export const deleteResultService = async (id: string) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid result ID", 400);
  }

  const result = await resultRepository.findResultById(id);

  if (!result) {
    throw new AppError("Result not found", 404);
  }

  if (result.status === "published") {
    throw new AppError(
      "Published results cannot be deleted",
      403
    );
  }

  return resultRepository.deleteResult(id);
};

// Publish result
export const publishResultService = async (id: string) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid result ID", 400);
  }

  const result = await resultRepository.findResultById(id);

  if (!result) {
    throw new AppError("Result not found", 404);
  }

  if (result.status === "published") {
    throw new AppError("Result is already published", 409);
  }

  return resultRepository.publishResult(id);
};
