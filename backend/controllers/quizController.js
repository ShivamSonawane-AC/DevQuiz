
import {
    addQuiz,
    getAllQuizzes,
    updateQuiz,
    deleteQuiz
} from "../models/quizModel.js";

// Create quiz
export async function createQuiz(req, res) {
    try {
        const { title, category, description } = req.body;

        if (!title || !category) {
            return res.status(400).json({
                message: "Title and category tera bhoot dalega"
            });
        }

        await addQuiz(
            title,
            category,
            description ?? null,
            req.user.id
        );

        return res.status(201).json({
            message: "Done donadone done"
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Nhi banana ja!"
        });
    }
}

// Get all quizzes
export async function fetchAllQuizzes(req, res) {
    try {
        const quizzes = await getAllQuizzes();

        return res.status(200).json(quizzes);

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Unable to fetch quizzes"
        });
    }
}

// Update quiz
export async function editQuiz(req, res) {
    try {
        const quizId = Number(req.params.quizId);
        const { title, category, description } = req.body;

        if (!Number.isInteger(quizId) || quizId <= 0) {
            return res.status(400).json({
                message: "Invalid quiz ID"
            });
        }

        if (!title || !category) {
            return res.status(400).json({
                message: "Please provide title and category"
            });
        }

        const result = await updateQuiz(
            quizId,
            title,
            category,
            description ?? null
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Quiz not found"
            });
        }

        return res.status(200).json({
            message: "Quiz updated successfully"
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Unable to update quiz"
        });
    }
}

// Delete quiz
export async function removeQuiz(req, res) {
    try {
        const quizId = Number(req.params.quizId);

        if (!Number.isInteger(quizId) || quizId <= 0) {
            return res.status(400).json({
                message: "Invalid quiz ID"
            });
        }

        const result = await deleteQuiz(quizId);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Quiz not found"
            });
        }

        return res.status(200).json({
            message: "Quiz deleted successfully"
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Unable to delete quiz"
        });
    }
}
