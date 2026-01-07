import express from "express";
import {
getAllTeachers,
getTeacherById,
createTeacher,
updateTeacher,
deleteTeacher,
updateTeacherSalary
} from "../controller/teacherController.js";

const router = express.Router();
router.get("/teachers", getAllTeachers);
router.get("/teachers/:id", getTeacherById);
router.post("/teachers", createTeacher);
router.put("/teachers/:id", updateTeacher);
router.delete("/teachers/:id", deleteTeacher);
router.put("/teachers/:id/salary", updateTeacherSalary);
export default router;