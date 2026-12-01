
import bcrypt from "bcryptjs";

import { sendEmail } from "./email.service";

import {
  createUser,
  findUserByEmail,
  findUserByEmailWithPassword,
  findUserByMobileNumber,
  findUserByMobileNumberWithPassword,
  findUserById,
} from "../repositories/user.repository";

import { normalizeMobileNumber } from "../utils/mobileNumber";
import { generateAccessToken } from "../utils/jwt";
import AppError from "../utils/AppError";

const SALT_ROUNDS = 12;

// Escape HTML special characters to prevent HTML injection
const escapeHtml = (value: string): string => {
  const entities: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };

  return value.replace(/[&<>"']/g, (char: string) => entities[char]);
};

interface RegisterInput {
  username: string;
  email: string;
  mobileNumber: string;
  password: string;
}

interface LoginInput {
  email?: string;
  mobileNumber?: string;
  password: string;
}

// Register a new user
export const registerUser = async (data: RegisterInput) => {
  const normalizedEmail = data.email.trim().toLowerCase();

  // Normalize mobile number
  const normalizedMobileNumber = normalizeMobileNumber(
    data.mobileNumber
  );

  // Check existing email
  const existingEmail = await findUserByEmail(normalizedEmail);

  if (existingEmail) {
    throw new AppError("Email is already registered", 409);
  }

  // Check existing mobile number
  const existingMobileNumber = await findUserByMobileNumber(
    normalizedMobileNumber
  );

  if (existingMobileNumber) {
    throw new AppError("Mobile number is already registered", 409);
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(
    data.password,
    SALT_ROUNDS
  );

  // Create user
  const user = await createUser({
    username: data.username.trim(),
    email: normalizedEmail,
    mobileNumber: normalizedMobileNumber,
    password: hashedPassword,
    role: "Student",
  });

  // Send welcome email after successful registration
  try {
    const safeUsername = escapeHtml(user.username);

    await sendEmail({
      to: user.email,
      subject: "Welcome to CampusConnect!",
      htmlContent: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>Welcome to CampusConnect!</h2>
          <p>Hello ${safeUsername},</p>
          <p>Your CampusConnect account has been successfully created.</p>
          <p>You can now access your university student management system.</p>
          <p>Thank you,<br>CampusConnect Team</p>
        </div>
      `,
      textContent: `Hello ${user.username}, welcome to CampusConnect! Your account has been successfully created.`,
    });
  } catch (error) {
    console.error("Welcome email sending failed:", error);
  }

  const token = generateAccessToken({
    sub: user._id.toString(),
    role: user.role,
  });

  return {
    user: {
      id: user._id.toString(),
      username: user.username,
      email: user.email,
      mobileNumber: user.mobileNumber,
      role: user.role,
      isActive: user.isActive,
    },
    token,
  };
};

// Login using email OR mobile number
export const loginUser = async (data: LoginInput) => {
  const hasEmail = Boolean(data.email?.trim());
  const hasMobileNumber = Boolean(data.mobileNumber?.trim());

  if (hasEmail === hasMobileNumber) {
    throw new AppError(
      "Provide either email or mobile number to login",
      400
    );
  }

  // Find user using email or mobile number
  let user: Awaited<ReturnType<typeof findUserByEmailWithPassword>>;

  if (hasEmail) {
    const normalizedEmail = data.email!.trim().toLowerCase();

    user = await findUserByEmailWithPassword(normalizedEmail);
  } else {
    const normalizedMobileNumber = normalizeMobileNumber(
      data.mobileNumber!
    );

    user = await findUserByMobileNumberWithPassword(
      normalizedMobileNumber
    );
  }

  if (!user || !user.isActive) {
    throw new AppError("Invalid email/mobile number or password", 401);
  }

  // Verify password
  const isPasswordValid = await bcrypt.compare(
    data.password,
    user.password
  );

  if (!isPasswordValid) {
    throw new AppError("Invalid email/mobile number or password", 401);
  }

  // Generate JWT access token
  const token = generateAccessToken({
    sub: user._id.toString(),
    role: user.role,
  });

  return {
    user: {
      id: user._id.toString(),
      username: user.username,
      email: user.email,
      mobileNumber: user.mobileNumber,
      role: user.role,
      isActive: user.isActive,
    },
    token,
  };
};

// Get current authenticated user
export const getCurrentUser = async (userId: string) => {
  const user = await findUserById(userId);

  if (!user) {
    throw new AppError("User not found", 404);
  }

  if (!user.isActive) {
    throw new AppError("Your account is inactive", 403);
  }

  return {
    id: user._id.toString(),
    username: user.username,
    email: user.email,
    mobileNumber: user.mobileNumber,
    role: user.role,
    isActive: user.isActive,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
};
