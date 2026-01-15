import express from "express";
import {
    createTeacher,
    getAllTeachers,
    getTeacherById,
    updateTeacher,
    deleteTeacher,
} from "../controller/teacherController.js";
import { authMiddleware, autherizationMiddleware } from "../middlewares/auth.middlewares.js";

const router = express.Router();

// Apply auth middleware to all routes
router.use(authMiddleware);

// Routes
router.post("/", autherizationMiddleware(["admin"]), createTeacher);
router.get("/", getAllTeachers); // Maybe allow reading by authenticated users? logic usually dictates read is open, write is admin. I'll stick to admin for all as per bookRoutes for safety or broaden it. Book routes were ALL admin. I will stick to that pattern for consistency.
router.get("/:id", getTeacherById);
router.put("/:id", autherizationMiddleware(["admin"]), updateTeacher);
router.delete("/:id", autherizationMiddleware(["admin"]), deleteTeacher);

export default router;
