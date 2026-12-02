
import { Router } from "express";

import { authenticate } from "../middleware/auth";
import * as userController from "../controllers/user.controller";
import AppError from "../utils/AppError";

const router = Router();

// Admin authorization middleware
const authorizeAdmin = (
  _req: any,
  res: any,
  next: any
) => {
  const auth = res.locals.auth;

  if (!auth) {
    return next(new AppError("Authentication required", 401));
  }

  if (auth.role !== "Admin" && auth.role !== "admin") {
    return next(new AppError("Access denied. Admins only.", 403));
  }

  next();
};

// All routes require authentication and Admin access
router.use(authenticate, authorizeAdmin);

// GET /api/v1/users
router.get("/", userController.getAllUsers);

// GET /api/v1/users/:id
router.get("/:id", userController.getUserById);

// PATCH /api/v1/users/:id
router.patch("/:id", userController.updateUser);

// DELETE /api/v1/users/:id
router.delete("/:id", userController.deactivateUser);

export default router;
