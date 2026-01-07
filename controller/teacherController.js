import {
  getAllTeacherModel,
  getTeacherByIdModel,
  createTeacherModel,
  updateTeacherModel,
  deleteTeacherModel,
  updateTeacherSalaryModel
} from "../model/teacherModel.js";
export const getAllTeachers = (req, res) => {
  getAllTeacherModel((err, results) => {
    if (err) {
      return res.status(500).json({ error: "Database query error" });
    }
    res.json(results);
  });
};

export const getTeacherById = (req, res) => {
  const teacherId = req.params.id;
  getTeacherByIdModel(teacherId, (err, results) => {
    if (err) {
      return res.status(500).json({ error: "Database query error" });
    }
    if (results.length === 0) {
      return res.status(404).json({ error: "Teacher not found" });
    }
    res.json(results[0]);
  });
};

export const createTeacher = (req, res) => {
  const body = req.body;
  createTeacherModel(body, (err, results) => {
    // console.log(body)
    if (err) {
      return res.status(500).json({ error: "Database insert error" });
    }
    res
      .status(201)
      .json({ message: "Teacher created successfully", teacherId: results.insertId });
  });
};


export const updateTeacher = (req, res) => {
  const teacherId = req.params.id;
  const body = req.body;
  updateTeacherModel(teacherId, body, (err, results) => {
    if (err) {
      return res.status(500).json({ error: "Database update error" });
    }
    res.json({ message: "Teacher updated successfully" });
  });
};

export const deleteTeacher = (req, res) => {
  const teacherId = req.params.id;
  deleteTeacherModel(teacherId, (err, results) => {
    if (err) {
      return res.status(500).json({ error: "Database delete error" });
    }
    res.json({ message: "Teacher deleted successfully" });
  });
};

export const updateTeacherSalary = (req, res) => {
  const teacherId = req.params.id;
  const { salary } = req.body;
  updateTeacherSalaryModel(teacherId, salary, (err, results) => {
    if (err) {
      return res.status(500).json({ error: "Database update error" });
    }
    res.json({ message: "Teacher salary updated successfully" });
  });
};


