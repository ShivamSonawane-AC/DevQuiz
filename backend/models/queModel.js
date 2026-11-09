
import pool from "../config/db.js";

export async function quesModAdd(quizId, que, opt1, opt2, opt3, opt4, correctAns) {
  const [result] = await pool.execute(
    "INSERT INTO questions (quizId, que, opt1, opt2, opt3, opt4, correctAns) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [quizId, que, opt1, opt2, opt3, opt4, correctAns]
  );
  return result;
}

export async function getQuestions(quizId) {
  const [rows] = await pool.execute(
    "SELECT queId, quizId, que, opt1, opt2, opt3, opt4 FROM questions WHERE quizId=?",
    [quizId]
  );
  return rows;
}

export async function getCorrectAnswersForQuiz(quizId) {
  const [rows] = await pool.execute(
    "SELECT * FROM questions WHERE quizId=?",
    [quizId]
  );
  return rows;
}

export async function updateQuestion(id, que, opt1, opt2, opt3, opt4, correctAns) {
  const [result] = await pool.execute(
    "UPDATE questions SET que=?, opt1=?, opt2=?, opt3=?, opt4=?, correctAns=? WHERE queId=?",
    [que, opt1, opt2, opt3, opt4, correctAns, id]
  );
  return result;
}

export async function deleteQuestion(id) {
  const [result] = await pool.execute(
    "DELETE FROM questions WHERE queId=?",
    [id]
  );
  return result;
}
