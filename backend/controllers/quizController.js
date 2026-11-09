
import { addQuiz, getAllQuizzes, updateQuiz, deleteQuiz } from "../models/quizModel.js";

export async function createQuiz(req, res) {
  const { title, category, description } = req.body;

  if (!title || !category) {
    return res.status(400).json({ message: "Title and category are required" });
  }

  try {
    await addQuiz(title, category, description || null, req.user.id);
    res.status(201).json({ message: "Quiz added successfully" });
  } catch {
    res.status(500).json({ message: "Unable to add quiz" });
  }
}

export async function fetchAllQuizzes(req, res) {
  try {
    const quizzes = await getAllQuizzes();
    res.json(quizzes);
  } catch {
    res.status(500).json({ message: "Unable to fetch quizzes" });
  }
}

export async function editQuiz(req, res) {
  const id = Number(req.params.quizId);
  const { title, category, description } = req.body;

  if (!id || !title || !category) {
    return res.status(400).json({ message: "Invalid quiz details" });
  }

  try {
    const result = await updateQuiz(id, title, category, description || null);

    if (!result.affectedRows) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    res.json({ message: "Quiz updated successfully" });
  } catch {
    res.status(500).json({ message: "Unable to update quiz" });
  }
}

export async function removeQuiz(req, res) {
  const id = Number(req.params.quizId);

  if (!id) {
    return res.status(400).json({ message: "Invalid quiz ID" });
  }

  try {
    const result = await deleteQuiz(id);

    if (!result.affectedRows) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    res.json({ message: "Quiz deleted successfully" });
  } catch {
    res.status(500).json({ message: "Unable to delete quiz" });
  }
}
