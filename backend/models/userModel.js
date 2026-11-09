
import pool from "../config/db.js";

export async function createUser(name, password, email, role) {
  const [result] = await pool.execute(
    "INSERT INTO users (name, password, email, role) VALUES (?, ?, ?, ?)",
    [name, password, email, role]
  );
  return result;
}

export async function getUserByEmail(email) {
  const [rows] = await pool.execute(
    "SELECT * FROM users WHERE email = ?",
    [email]
  );
  return rows[0];
}

export async function getAllUsers() {
  const [rows] = await pool.execute(
    "SELECT id, name, email, role FROM users ORDER BY id DESC"
  );
  return rows;
}
