
import {
  quesModAdd,
  getQuestions,
  getCorrectAnswersForQuiz,
  updateQuestion,
  deleteQuestion
} from "../models/queModel.js";

export async function quesAdd(req, res) {
  const { quizId, que, opt1, opt2, opt3, opt4, correctAns } = req.body;

  if (!quizId || !que || !opt1 || !opt2 || !correctAns) {
    return res.status(400).json({ message: "Please fill required fields" });
  }

  try {
    await quesModAdd(quizId, que, opt1, opt2, opt3 || null, opt4 || null, correctAns);
    res.status(201).json({ message: "Question added successfully" });
  } catch {
    res.status(500).json({ message: "Unable to add question" });
  }
}

export async function getAllQuestions(req, res) {
  try {
    const questions = await getQuestions(Number(req.params.quizId));
    res.json(questions);
  } catch {
    res.status(500).json({ message: "Unable to fetch questions" });
  }
}

export async function getAdminQuestions(req, res) {
  try {
    const questions = await getCorrectAnswersForQuiz(Number(req.params.quizId));
    res.json(questions);
  } catch {
    res.status(500).json({ message: "Unable to fetch questions" });
  }
}

export async function updateQuestionById(req, res) {
  const id = Number(req.params.queId);
  const { que, opt1, opt2, opt3, opt4, correctAns } = req.body;

  if (!id || !que || !opt1 || !opt2 || !correctAns) {
    return res.status(400).json({ message: "Invalid question details" });
  }

  try {
    const result = await updateQuestion(id, que, opt1, opt2, opt3 || null, opt4 || null, correctAns);

    if (!result.affectedRows) {
      return res.status(404).json({ message: "Question not found" });
    }

    res.json({ message: "Question updated successfully" });
  } catch {
    res.status(500).json({ message: "Unable to update question" });
  }
}

export async function deleteQuestionById(req, res) {
  const id = Number(req.params.queId);

  if (!id) {
    return res.status(400).json({ message: "Invalid question ID" });
  }

  try {
    const result = await deleteQuestion(id);

    if (!result.affectedRows) {
      return res.status(404).json({ message: "Question not found" });
    }

    res.json({ message: "Question deleted successfully" });
  } catch {
    res.status(500).json({ message: "Unable to delete question" });
  }
}
