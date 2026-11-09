import pool from "../config/db.js";

// Create user
export async function createUser(username, password, email, role) {
    const [result] = await pool.execute(
        `INSERT INTO users (name, password, email, role)
         VALUES (?, ?, ?, ?)`,
        [username, password, email, role]
    );

    return result;
}

// Find user for login
export async function getUserByEmail(email) {
    const [rows] = await pool.execute(
        "SELECT id, name, password, email, role FROM users WHERE email = ?",
        [email]
    );

    return rows[0];
}

// Get all users without showing passwords
export async function getAllUsers() {
    const [rows] = await pool.execute(
        "SELECT id, name, email, role FROM users ORDER BY id DESC"
    );

    return rows;
}