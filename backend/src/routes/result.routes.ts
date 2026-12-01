
import { Router } from "express";

import * as resultController from "../controllers/result.controller";
import { authenticate, allowRoles } from "../middleware/auth";

const router = Router();

// All result routes require authentication
router.use(authenticate);

// Create a new result
router.post(
  "/",
  allowRoles("Admin", "Lecturer"),
  resultController.createResultController
);

// Get all results (Admin only)
router.get(
  "/",
  allowRoles("Admin"),
  resultController.getAllResultsController
);

// Get results by student ID
router.get(
  "/student/:studentId",
  allowRoles("Admin", "Lecturer"),
  resultController.getResultsByStudentController
);

// Get results by course ID
router.get(
  "/course/:courseId",
  allowRoles("Admin", "Lecturer"),
  resultController.getResultsByCourseController
);

// Get result by ID
router.get(
  "/:id",
  allowRoles("Admin", "Lecturer"),
  resultController.getResultByIdController
);

// Update result
router.put(
  "/:id",
  allowRoles("Admin", "Lecturer"),
  resultController.updateResultController
);

// Delete result (Admin only)
router.delete(
  "/:id",
  allowRoles("Admin"),
  resultController.deleteResultController
);

// Publish result (Admin only)
router.post(
  "/:id/publish",
  allowRoles("Admin"),
  resultController.publishResultController
);

export default router;
