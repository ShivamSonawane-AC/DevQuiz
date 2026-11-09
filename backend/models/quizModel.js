
import pool from "../config/db.js";

export async function addQuiz(title, category, description, createdBy) {
  const [result] = await pool.execute(
    "INSERT INTO quizzes (title, category, description, createdBy) VALUES (?, ?, ?, ?)",
    [title, category, description, createdBy]
  );
  return result;
}

export async function getAllQuizzes() {
  const [rows] = await pool.execute(
    "SELECT quizId, title, category, description FROM quizzes"
  );
  return rows;
}

export async function updateQuiz(id, title, category, description) {
  const [result] = await pool.execute(
    "UPDATE quizzes SET title=?, category=?, description=? WHERE quizId=?",
    [title, category, description, id]
  );
  return result;
}

export async function deleteQuiz(id) {
  const [result] = await pool.execute(
    "DELETE FROM quizzes WHERE quizId=?",
    [id]
  );
  return result;
}
