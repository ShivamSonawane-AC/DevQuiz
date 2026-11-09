import {
    addFlashcard,
    getAllFlashcards,
    deleteFlashcard
} from "../models/flashcardModel.js";

// Create flashcard
export async function createFlashcard(req, res) {
    try {
        const { category, question, answer } = req.body;

        if (!category || !question || !answer) {
            return res.status(400).json({
                message: "Please provide category, question and answer"
            });
        }

        await addFlashcard(
            category,
            question,
            answer,
            req.user.id
        );

        return res.status(201).json({
            message: "Flashcard created successfully"
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Unable to create flashcard"
        });
    }
}

// Get all flashcards
export async function fetchAllFlashcards(req, res) {
    try {
        const flashcards = await getAllFlashcards();

        return res.status(200).json(flashcards);

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Unable to fetch flashcards"
        });
    }
}

// Delete flashcard
export async function removeFlashcard(req, res) {
    try {
        const flashcardId = Number(req.params.flashcardId);

        if (!Number.isInteger(flashcardId) || flashcardId <= 0) {
            return res.status(400).json({
                message: "Invalid flashcard ID"
            });
        }

        const result = await deleteFlashcard(flashcardId);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Flashcard not found"
            });
        }

        return res.status(200).json({
            message: "Flashcard deleted successfully"
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Unable to delete flashcard"
        });
    }
}