import express from "express";
import {
    createSubject,
    getAllSubjects,
    getSubjectById,
    updateSubject,
    deleteSubject,
} from "../controller/subjectController.js";
import { authMiddleware, autherizationMiddleware } from "../middlewares/auth.middlewares.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", autherizationMiddleware(["admin"]), createSubject);
router.get("/", getAllSubjects);
router.get("/:id", getSubjectById);
router.put("/:id", autherizationMiddleware(["admin"]), updateSubject);
router.delete("/:id", autherizationMiddleware(["admin"]), deleteSubject);

export default router;
