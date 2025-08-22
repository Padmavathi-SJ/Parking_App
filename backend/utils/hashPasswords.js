// Run this script once to hash all existing passwords
import bcrypt from 'bcryptjs';
import pool from '../DB/db.js';

const hashExistingPasswords = async () => {
  try {
    const [admins] = await pool.promise().query("SELECT id, password FROM Admin");
    
    for (const admin of admins) {
      const hashedPassword = await bcrypt.hash(admin.password, 12);
      await pool.promise().query("UPDATE Admin SET password = ? WHERE id = ?", [hashedPassword, admin.id]);
      console.log(`Hashed password for admin ID: ${admin.id}`);
    }
    
    console.log("All admin passwords hashed successfully");
  } catch (error) {
    console.error("Error hashing passwords:", error);
  }
};

hashExistingPasswords();