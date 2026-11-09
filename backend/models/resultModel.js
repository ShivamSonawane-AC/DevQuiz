
import pool from "../config/db.js";

export async function saveResult(id, quizId, score, total) {
  const [result] = await pool.execute(
    "INSERT INTO results (id, quizId, score, total_questions) VALUES (?, ?, ?, ?)",
    [id, quizId, score, total]
  );
  return result;
}
