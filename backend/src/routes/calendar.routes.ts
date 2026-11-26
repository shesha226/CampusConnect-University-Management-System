
import { Router } from "express";
import { connectGoogleCalendar } from "../controllers/calendar.controller";

const router = Router();

router.get("/connect", connectGoogleCalendar);

export default router;
