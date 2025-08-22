import pool from "../../DB/db.js";
import bcrypt from 'bcryptjs';

export const createAdmin = (adminData) => {
  return new Promise(async (resolve, reject) => {
    const { name, email, password, mobile_num } = adminData;
    
    try {
      const hashedPassword = await bcrypt.hash(password, 12);
      
      const query = `
        INSERT INTO Admin (name, email, password, mobile_num) 
        VALUES (?, ?, ?, ?)
      `;
      
      pool.query(query, [name, email, hashedPassword, mobile_num || null], (err, result) => {
        if (err) {
          reject(err);
        } else {
          resolve({
            id: result.insertId,
            name,
            email,
            mobile_num: mobile_num || null
          });
        }
      });
    } catch (error) {
      reject(error);
    }
  });
};

export const getAllAdmins = () => {
  return new Promise((resolve, reject) => {
    pool.query("SELECT id, name, email, mobile_num FROM Admin", (err, rows) => {
      if (err) {
        reject(err);
      } else {
        resolve(rows);
      }
    });
  });
};