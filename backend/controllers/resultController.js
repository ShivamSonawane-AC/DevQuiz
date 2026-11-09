
import { saveResult } from "../models/resultModel.js";
import { getCorrectAnswersForQuiz } from "../models/queModel.js";

export async function createResult(req, res) {
  const { quizId, answers } = req.body;
  const id = Number(quizId);

  if (!id || !Array.isArray(answers) || !answers.length) {
    return res.status(400).json({ message: "Invalid quiz answers" });
  }

  try {
    const questions = await getCorrectAnswersForQuiz(id);

    if (!questions.length) {
      return res.status(404).json({ message: "No questions found" });
    }

    if (
      answers.length !== questions.length ||
      answers.some(a => !Number.isInteger(a.queId) || typeof a.answer !== "string") ||
      new Set(answers.map(a => a.queId)).size !== answers.length ||
      questions.some(q => !answers.some(a => a.queId === q.queId))
    ) {
      return res.status(400).json({ message: "Please answer every question" });
    }

    let score = 0;

    questions.forEach(q => {
      const answer = answers.find(a => a.queId === q.queId);
      if (answer.answer === q.correctAns) score++;
    });

    await saveResult(req.user.id, id, score, questions.length);

    res.status(201).json({
      message: "Quiz submitted successfully",
      score,
      total_questions: questions.length
    });
  } catch {
    res.status(500).json({ message: "Unable to submit quiz" });
  }
}
