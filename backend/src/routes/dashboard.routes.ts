
import { Router } from "express";

import { getAdminDashboard } from "../controllers/dashboard.controller";
import { authenticate, allowRoles } from "../middleware/auth";

const router = Router();

// Admin-only dashboard access
router.get(
  "/admin",
  authenticate,
  allowRoles("Admin"),
  getAdminDashboard
);

export default router;
