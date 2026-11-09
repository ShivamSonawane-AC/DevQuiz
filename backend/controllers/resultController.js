
import { saveResult } from "../models/resultModel.js";
import { getCorrectAnswersForQuiz } from "../models/queModel.js";

// Submit quiz and calculate score
export async function createResult(req, res) {
    try {
        const { quizId, answers } = req.body;
        const id = Number(quizId);

        if (
            !Number.isInteger(id) ||
            id <= 0 ||
            !Array.isArray(answers) ||
            answers.length === 0
        ) {
            return res.status(400).json({
                message: "Thikse bhejle quizId and answers"
            });
        }

        const questions = await getCorrectAnswersForQuiz(id);

        if (questions.length === 0) {
            return res.status(404).json({
                message: "No questions found for this quiz"
            });
        }

        const submittedIds = answers.map(item => item.queId);

        if (
            answers.some(item =>
                !Number.isInteger(item.queId) ||
                typeof item.answer !== "string"
            ) ||
            new Set(submittedIds).size !== answers.length ||
            answers.length !== questions.length ||
            questions.some(q => !submittedIds.includes(q.queId))
        ) {
            return res.status(400).json({
                message: "Please submit one answer for every question"
            });
        }

        let score = 0;

        questions.forEach(question => {
            const submitted = answers.find(
                item => item.queId === question.queId
            );

            if (submitted.answer === question.correctAns) {
                score++;
            }
        });

        await saveResult(
            req.user.id,
            id,
            score,
            questions.length
        );

        return res.status(201).json({
            message: "Quiz done, Nacho!",
            score,
            total_questions: questions.length
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Unable to submit quiz"
        });
    }
}
