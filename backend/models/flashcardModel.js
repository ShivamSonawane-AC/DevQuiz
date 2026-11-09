import pool from "../config/db.js";

// Add flashcard
export async function addFlashcard(category, question, answer, createdBy) {
    const [result] = await pool.execute(
        `INSERT INTO flashcards (category, question, answer, createdBy)
         VALUES (?, ?, ?, ?)`,
        [category, question, answer, createdBy]
    );

    return result;
}

// Get all flashcards
export async function getAllFlashcards() {
    const [rows] = await pool.execute(
        `SELECT flashcardId, category, question, answer
         FROM flashcards`
    );

    return rows;
}

// Delete flashcard
export async function deleteFlashcard(flashcardId) {
    const [result] = await pool.execute(
        `DELETE FROM flashcards WHERE flashcardId = ?`,
        [flashcardId]
    );

    return result;
}