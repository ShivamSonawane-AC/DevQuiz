
import {
    quesModAdd,
    getQuestions,
    getCorrectAnswersForQuiz,
    updateQuestion,
    deleteQuestion
} from "../models/queModel.js";

// Add question
export async function quesAdd(req, res) {
    try {
        const { quizId, que, opt1, opt2, opt3, opt4, correctAns } = req.body;

        if (!quizId || !que || !opt1 || !opt2 || !correctAns) {
            return res.status(400).json({
                message: "Please provide all required fields"
            });
        }

        await quesModAdd(
            quizId, que, opt1, opt2, opt3 ?? null, opt4 ?? null, correctAns
        );

        return res.status(201).json({
            message: "Question added successfully"
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Unable to add question"
        });
    }
}

// Get questions for students
export async function getAllQuestions(req, res) {
    try {
        const quizId = Number(req.params.quizId);

        if (!Number.isInteger(quizId) || quizId <= 0) {
            return res.status(400).json({
                message: "Invalid quiz ID"
            });
        }

        const questions = await getQuestions(quizId);

        return res.status(200).json(questions);
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Unable to fetch questions"
        });
    }
}

// Get questions for admin
export async function getAdminQuestions(req, res) {
    try {
        const quizId = Number(req.params.quizId);

        if (!Number.isInteger(quizId) || quizId <= 0) {
            return res.status(400).json({
                message: "Invalid quiz ID"
            });
        }

        const questions = await getCorrectAnswersForQuiz(quizId);

        return res.status(200).json(questions);
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Unable to fetch questions"
        });
    }
}

// Update question
export async function updateQuestionById(req, res) {
    try {
        const queId = Number(req.params.queId);
        const { que, opt1, opt2, opt3, opt4, correctAns } = req.body;

        if (!Number.isInteger(queId) || queId <= 0) {
            return res.status(400).json({
                message: "Invalid question ID"
            });
        }

        if (!que || !opt1 || !opt2 || !correctAns) {
            return res.status(400).json({
                message: "Please provide all required fields"
            });
        }

        const result = await updateQuestion(
            queId,
            que,
            opt1,
            opt2,
            opt3 ?? null,
            opt4 ?? null,
            correctAns
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Question not found"
            });
        }

        return res.status(200).json({
            message: "Question updated successfully"
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Unable to update question"
        });
    }
}

// Delete question
export async function deleteQuestionById(req, res) {
    try {
        const queId = Number(req.params.queId);

        if (!Number.isInteger(queId) || queId <= 0) {
            return res.status(400).json({
                message: "Invalid question ID"
            });
        }

        const result = await deleteQuestion(queId);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Question not found"
            });
        }

        return res.status(200).json({
            message: "Question deleted successfully"
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Unable to delete question"
        });
    }
}
