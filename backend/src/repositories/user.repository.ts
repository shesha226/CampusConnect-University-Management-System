
import User, { type UserType } from "../models/User";

// Get all users (exclude passwords)
export const findAllUsers = async () => {
  return User.find()
    .select("-password")
    .sort({ createdAt: -1 });
};

// Find user by email
export const findUserByEmail = async (email: string) => {
  return User.findOne({ email });
};

// Find user by mobile number
export const findUserByMobileNumber = async (mobileNumber: string) => {
  return User.findOne({ mobileNumber });
};

// Find user by email including password (Login only)
export const findUserByEmailWithPassword = async (email: string) => {
  return User.findOne({ email }).select("+password");
};

// Find user by mobile number including password (Login only)
export const findUserByMobileNumberWithPassword = async (
  mobileNumber: string
) => {
  return User.findOne({ mobileNumber }).select("+password");
};

// Find user by ID
export const findUserById = async (id: string) => {
  return User.findById(id);
};

// Create user (used by Auth registration)
export const createUser = async (
  userData: Pick<
    UserType,
    "username" | "email" | "mobileNumber" | "password" | "role"
  >
) => {
  return User.create(userData);
};

// Update user details
export const updateUserById = async (
  id: string,
  updateData: Partial<
    Pick<UserType, "username" | "email" | "mobileNumber" | "role">
  >
) => {
  return User.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  });
};

// Deactivate user instead of permanently deleting
export const deactivateUserById = async (id: string) => {
  return User.findByIdAndUpdate(
    id,
    { isActive: false },
    { new: true }
  );
};
