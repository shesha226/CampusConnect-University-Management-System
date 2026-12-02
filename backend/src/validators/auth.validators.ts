import { z } from "zod";

export const registerSchema = z.object({
    username: z.string().min(3).max(30),
    email: z.string().email(),
    password: z.string().min(6),
    mobileNumber: z.string().min(10).max(15),
    role: z.enum(["student", "teacher", "admin"]).default("student"),
});


export const loginSchema = z.object({
  identifier: z.string().trim().min(1, "Email or mobile number is required"),
  password: z.string().min(6),
});
