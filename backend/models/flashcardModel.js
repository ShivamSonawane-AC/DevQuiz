
import pool from "../config/db.js";

export async function addFlashcard(category, question, answer, createdBy) {
  const [result] = await pool.execute(
    "INSERT INTO flashcards (category, question, answer, createdBy) VALUES (?, ?, ?, ?)",
    [category, question, answer, createdBy]
  );
  return result;
}

export async function getAllFlashcards() {
  const [rows] = await pool.execute(
    "SELECT * FROM flashcards ORDER BY flashcardId DESC"
  );
  return rows;
}

export async function deleteFlashcard(id) {
  const [result] = await pool.execute(
    "DELETE FROM flashcards WHERE flashcardId = ?",
    [id]
  );
  return result;
}
