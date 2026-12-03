
import { Router } from "express";

import {
  enrollStudent,
  getEnrollmentsByCourse,
  getEnrolledStudentCount,
  getCourseEnrollmentStatistics,
} from "../controllers/enrollment.controller";

import { authenticate, allowRoles } from "../middleware/auth";

const router = Router();

// Admin can create an enrollment
router.post(
  "/",
  authenticate,
  allowRoles("Admin"),
  enrollStudent
);

// Admin can view enrolled students
router.get(
  "/course/:courseId",
  authenticate,
  allowRoles("Admin"),
  getEnrollmentsByCourse
);

// Admin can view enrolled student count
router.get(
  "/course/:courseId/count",
  authenticate,
  allowRoles("Admin"),
  getEnrolledStudentCount
);

// Admin can view all course enrollment statistics
router.get(
  "/statistics",
  authenticate,
  allowRoles("Admin"),
  getCourseEnrollmentStatistics
);

export default router;
