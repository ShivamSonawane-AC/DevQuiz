
import pool from "../config/db.js";

// Save quiz result
export async function saveResult(id, quizId, score, total_questions) {
    const [result] = await pool.execute(
        `INSERT INTO results (id, quizId, score, total_questions)
         VALUES (?, ?, ?, ?)`,
        [id, quizId, score, total_questions]
    );

    return result;
}
