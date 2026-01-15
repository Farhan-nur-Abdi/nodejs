import express from "express";
import {
    createStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent,
} from "../controller/studentController.js";
import { authMiddleware, autherizationMiddleware } from "../middlewares/auth.middlewares.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", autherizationMiddleware(["admin"]), createStudent);
router.get("/", getAllStudents);
router.get("/:id", getStudentById);
router.put("/:id", autherizationMiddleware(["admin"]), updateStudent);
router.delete("/:id", autherizationMiddleware(["admin"]), deleteStudent);

export default router;
