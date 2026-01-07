import db from "../config/db.js";

export const getAllTeacherModel = (callback) => {
  const query = "SELECT * FROM teacher";
  db.query(query, (err, results) => {
    if (err) {
      return callback(err, null);
    }
    callback(null, results);
  });
};

export const getTeacherByIdModel = (teacherId, callback) => {
  const query = "SELECT * FROM teacher WHERE id = ?";
  db.query(query, [teacherId], (err, results) => {
    if (err) {
      return callback(err, null);
    }
    callback(null, results);
  });
};

export const createTeacherModel = (data, callback) => {
  // console.log(data)
  const query = "INSERT INTO teacher(name,description,salary) values(?,?,?)";
  db.query(query, [data.name, data.description, data.salary], (err, results) => {
    if (err) {
      return callback(err, null);
    }
    callback(null, results);
  });
};

export const updateTeacherModel = (teacherId, data, callback) => {
  const query = "UPDATE teacher SET name = ?, description = ?, salary = ? WHERE id = ?";
  db.query(
    query,
    [data.name, data.description, data.salary, teacherId],
    (err, results) => {
      if (err) {
        return callback(err, null);
        }
        callback(null, results);
    }
    );
};
export const deleteTeacherModel = (teacherId, callback) => {
  const query = "DELETE FROM teacher WHERE id = ?";
    db.query(query, [teacherId], (err, results) => {
    if (err) {
      return callback(err, null);
    }
    callback(null, results);
  }
    );
};

export const updateTeacherSalaryModel = (teacherId, salary, callback) => {
  const query = "UPDATE teacher SET salary = ? WHERE id = ?";
  db.query(
    query,
    [salary, teacherId],
    (err, results) => {
      if (err) {
        return callback(err, null);
        }
        callback(null, results);
    }
    );
}