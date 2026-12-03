
import mongoose from "mongoose";

import {
  createEnrollment,
  findEnrollmentByStudentAndCourse,
  findEnrollmentsByCourse,
  countEnrolledStudentsByCourse,
  getCourseEnrollmentStatistics,
} from "../repositories/enrollment.repository";

import Student from "../models/Student";
import Course from "../models/Course";

import AppError from "../utils/AppError";

// Enroll a student in a course
export const enrollStudent = async (
  studentId: string,
  courseId: string
) => {
  if (
    !mongoose.Types.ObjectId.isValid(studentId) ||
    !mongoose.Types.ObjectId.isValid(courseId)
  ) {
    throw new AppError("Invalid student or course ID", 400);
  }

  const student = await Student.findById(studentId);

  if (!student || !student.isActive) {
    throw new AppError("Student not found or inactive", 404);
  }

  const course = await Course.findById(courseId);

  if (!course || !course.isActive) {
    throw new AppError("Course not found or inactive", 404);
  }

  const existingEnrollment =
    await findEnrollmentByStudentAndCourse(
      studentId,
      courseId
    );

  if (existingEnrollment) {
    if (existingEnrollment.status === "Enrolled") {
      throw new AppError(
        "Student is already enrolled in this course",
        409
      );
    }

    throw new AppError(
      "An enrollment record already exists. Re-enrollment is not supported yet.",
      409
    );
  }

  try {
    return await createEnrollment(studentId, courseId);
  } catch (error) {
    if (
      error instanceof mongoose.mongo.MongoServerError &&
      error.code === 11000
    ) {
      throw new AppError(
        "Student is already enrolled in this course",
        409
      );
    }

    throw error;
  }
};

// Get students enrolled in a course
export const getEnrollmentsByCourse = async (
  courseId: string
) => {
  if (!mongoose.Types.ObjectId.isValid(courseId)) {
    throw new AppError("Invalid course ID", 400);
  }

  const course = await Course.findById(courseId);

  if (!course) {
    throw new AppError("Course not found", 404);
  }

  return findEnrollmentsByCourse(courseId);
};

// Get enrolled student count for a course
export const getEnrolledStudentCount = async (
  courseId: string
) => {
  if (!mongoose.Types.ObjectId.isValid(courseId)) {
    throw new AppError("Invalid course ID", 400);
  }

  const course = await Course.findById(courseId);

  if (!course) {
    throw new AppError("Course not found", 404);
  }

  return countEnrolledStudentsByCourse(courseId);
};

// Get enrollment statistics for all courses
export const getAllCourseEnrollmentStatistics = async () => {
  return getCourseEnrollmentStatistics();
};
