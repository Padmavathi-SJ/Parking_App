import pool from "../../DB/db.js";
import bcrypt from 'bcryptjs';

export const findAdminByEmail = (email) => {
  return new Promise((resolve, reject) => {
    pool.query("SELECT * FROM Admin WHERE email = ?", [email], (err, rows) => {
      if (err) {
        reject(err);
      } else {
        resolve(rows[0]);
      }
    });
  });
};

export const comparePassword = async (plainPassword, hashedPassword) => {
  return await bcrypt.compare(plainPassword, hashedPassword);
};