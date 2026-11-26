
import { googleOAuthClient } from "./google-calendar.config";

const GOOGLE_CALENDAR_SCOPES = [
    "https://www.googleapis.com/auth/calendar.events",
];

export class GoogleCalendarService {
    static generateAuthUrl(): string {
        return googleOAuthClient.generateAuthUrl({
            access_type: "offline",
            scope: GOOGLE_CALENDAR_SCOPES,
            prompt: "consent",
        });
    }
}
