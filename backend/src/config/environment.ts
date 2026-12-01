
import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
    NODE_ENV: z
        .enum(["development", "production", "test"])
        .default("development"),

    PORT: z.coerce.number().int().positive().default(5000),

    MONGODB_URI: z.string().min(1, "MongoDB URI is required"),

    JWT_SECRET: z.string().min(32, "JWT secret must be at least 32 characters"),

    FRONTEND_URL: z.string().url().default("http://localhost:3000"),

    // Google OAuth Configuration
    GOOGLE_CLIENT_ID: z.string().min(1, "Google Client ID is required"),

    GOOGLE_CLIENT_SECRET: z.string().min(1, "Google Client Secret is required"),

    GOOGLE_REDIRECT_URI: z.string().url(
        "Google Redirect URI must be a valid URL"
    ),
    BREVO_API_KEY: z.string().min(1, "Brevo API Key is required"),

    BREVO_SENDER_EMAIL: z
    .string()
    .email("Invalid Brevo sender email"),

    BREVO_SENDER_NAME: z
    .string()
    .min(1, "Brevo sender name is required"),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
    console.error("Invalid environment configuration:");
    console.error(parsedEnv.error.flatten().fieldErrors);
    process.exit(1);
}

export const env = parsedEnv.data;
