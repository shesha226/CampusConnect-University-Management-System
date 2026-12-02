
import type { Request, Response } from "express";

import * as userService from "../services/user.service";
import asyncHandler from "../utils/asyncHandler";
import AppError from "../utils/AppError";
import { type ApiResponse } from "../utils/ApiResponse";

// Safely extract route parameters
const getRouteParam = (req: Request, name: string): string => {
  const value = req.params[name];

  if (typeof value !== "string") {
    throw new AppError("Invalid route parameter", 400);
  }

  return value;
};

// GET /api/v1/users
export const getAllUsers = asyncHandler(
  async (_req: Request, res: Response) => {
    const users = await userService.getAllUsers();

    res.status(200).json({
      success: true,
      message: "Users retrieved successfully",
      data: users,
    } satisfies ApiResponse<typeof users>);
  }
);

// GET /api/v1/users/:id
export const getUserById = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = getRouteParam(req, "id");

    const user = await userService.getUserById(userId);

    res.status(200).json({
      success: true,
      message: "User retrieved successfully",
      data: user,
    } satisfies ApiResponse<typeof user>);
  }
);

// PATCH /api/v1/users/:id
export const updateUser = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = getRouteParam(req, "id");

    const updatedUser = await userService.updateUser(
      userId,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: updatedUser,
    } satisfies ApiResponse<typeof updatedUser>);
  }
);

// DELETE /api/v1/users/:id
export const deactivateUser = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = getRouteParam(req, "id");

    const user = await userService.deactivateUser(userId);

    res.status(200).json({
      success: true,
      message: "User deactivated successfully",
      data: user,
    } satisfies ApiResponse<typeof user>);
  }
);
