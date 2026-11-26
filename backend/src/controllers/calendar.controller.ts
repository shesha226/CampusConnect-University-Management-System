
import { Request, Response } from "express";
import { GoogleCalendarService } from "../integrations/calendar/google-calendar.service";
import asyncHandler from "../utils/asyncHandler";

export const connectGoogleCalendar = asyncHandler(
    async (_req: Request, res: Response) => {
        const authUrl = GoogleCalendarService.generateAuthUrl();

        res.status(200).json({
            success: true,
            message: "Google Calendar authorization URL generated successfully",
            data: {
                authUrl,
            },
        });
    }
);
