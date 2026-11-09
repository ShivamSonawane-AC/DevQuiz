
import pool from "../config/db.js";

// Add question
export async function quesModAdd(quizId, que, opt1, opt2, opt3, opt4, correctAns) {
    const [rows] = await pool.execute(
        `INSERT INTO questions
        (quizId, que, opt1, opt2, opt3, opt4, correctAns)
        VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [quizId, que, opt1, opt2, opt3, opt4, correctAns]
    );
    return rows;
}

// Get questions without correct answers
export async function getQuestions(quizId) {
    const [rows] = await pool.execute(
        `SELECT queId, quizId, que, opt1, opt2, opt3, opt4
         FROM questions WHERE quizId = ?`,
        [quizId]
    );
    return rows;
}

// Get questions with correct answers for admin and scoring
export async function getCorrectAnswersForQuiz(quizId) {
    const [rows] = await pool.execute(
        `SELECT queId, quizId, que, opt1, opt2, opt3, opt4, correctAns
         FROM questions
         WHERE quizId = ?`,
        [quizId]
    );
    return rows;
}

// Update question
export async function updateQuestion(queId, que, opt1, opt2, opt3, opt4, correctAns) {
    const [rows] = await pool.execute(
        `UPDATE questions
         SET que = ?, opt1 = ?, opt2 = ?, opt3 = ?, opt4 = ?, correctAns = ?
         WHERE queId = ?`,
        [que, opt1, opt2, opt3, opt4, correctAns, queId]
    );
    return rows;
}

// Delete question
export async function deleteQuestion(queId) {
    const [rows] = await pool.execute(
        `DELETE FROM questions WHERE queId = ?`,
        [queId]
    );
    return rows;
}
