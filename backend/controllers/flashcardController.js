
import {
  addFlashcard,
  getAllFlashcards,
  deleteFlashcard
} from "../models/flashcardModel.js";

export async function createFlashcard(req, res) {
  const { category, question, answer } = req.body;

  if (!category || !question || !answer) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    await addFlashcard(category, question, answer, req.user.id);
    res.status(201).json({ message: "Flashcard added successfully" });
  } catch {
    res.status(500).json({ message: "Unable to add flashcard" });
  }
}

export async function fetchAllFlashcards(req, res) {
  try {
    const flashcards = await getAllFlashcards();
    res.status(200).json(flashcards);
  } catch {
    res.status(500).json({ message: "Unable to fetch flashcards" });
  }
}

export async function removeFlashcard(req, res) {
  try {
    const result = await deleteFlashcard(Number(req.params.flashcardId));

    if (!result.affectedRows) {
      return res.status(404).json({ message: "Flashcard not found" });
    }

    res.status(200).json({ message: "Flashcard deleted successfully" });
  } catch {
    res.status(500).json({ message: "Unable to delete flashcard" });
  }
}
