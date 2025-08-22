// models/userModel.js
import pool from "../../DB/db.js";

/*
export const createUser = (userData) => {
  return new Promise((resolve, reject) => {
    const { email, password, name } = userData;

    pool.query(
      "INSERT INTO Admin (email, password, name) VALUES (?, ?, ?)",
      [email, password, name],
      (err, result) => {
        if (err) {
          reject(err);
        } else {
          resolve(result);
        }
      }
    );
  });
};
*/

export const findUserByEmail = (email) => {
  return new Promise((resolve, reject) => {
    pool.query("SELECT * FROM employees WHERE email = ?", [email], (err, rows) => {
      if (err) {
        reject(err);
      } else {
        resolve(rows[0]); // return first user if exists
      }
    });
  });
};

