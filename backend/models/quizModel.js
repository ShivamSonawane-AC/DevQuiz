
import pool from "../config/db.js";

// Create quiz
export async function addQuiz(title, category, description, createdBy) {
    const [result] = await pool.execute(
        `INSERT INTO quizzes (title, category, description, createdBy)
         VALUES (?, ?, ?, ?)`,
        [title, category, description, createdBy]
    );

    return result;
}

// Get all quizzes
export async function getAllQuizzes() {
    const [rows] = await pool.execute(
        `SELECT quizId, title, category, description
         FROM quizzes`
    );

    return rows;
}

// Update quiz
export async function updateQuiz(quizId, title, category, description) {
    const [result] = await pool.execute(
        `UPDATE quizzes
         SET title = ?, category = ?, description = ?
         WHERE quizId = ?`,
        [title, category, description, quizId]
    );

    return result;
}

// Delete quiz
export async function deleteQuiz(quizId) {
    const [result] = await pool.execute(
        `DELETE FROM quizzes WHERE quizId = ?`,
        [quizId]
    );

    return result;
}
