import type { Request, Response } from "express";

import * as dashboardService from "../services/dashboard.service";
import asyncHandler from "../utils/asyncHandler";
import { type ApiResponse } from "../utils/ApiResponse";
import { success } from "zod";


export const getAdminDashboard = asyncHandler(
  async (_req: Request, res: Response) => {
    const dashboardData = await dashboardService.getAdminDashboardStats();
        res.status(200).json(
        {success: true,
        message: "Admin dashboard stats retrieved successfully",
        data: dashboardData} satisfies ApiResponse<typeof dashboardData>
    );
  }
    );
 