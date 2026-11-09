
import express from "express";

import { register, login } from "../controllers/authController.js";

import {
    quesAdd,
    getAllQuestions,
    getAdminQuestions,
    updateQuestionById,
    deleteQuestionById
} from "../controllers/quesControllers.js";

import {
    createQuiz,
    fetchAllQuizzes,
    editQuiz,
    removeQuiz
} from "../controllers/quizController.js";

import {
    createFlashcard,
    fetchAllFlashcards,
    removeFlashcard
} from "../controllers/flashcardController.js";

import { createResult } from "../controllers/resultController.js";
import { fetchAllUsers } from "../controllers/userController.js";
import { sendMessage } from "../controllers/contactController.js";

import {
    verifyToken,
    verifyAdmin
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Authentication
router.post("/register", register);
router.post("/login", login);

// Contact Us
router.post("/contact", sendMessage);

// Login required
router.use(verifyToken);

// Users
router.get("/users", verifyAdmin, fetchAllUsers);

// Questions
router.post("/ques/add", verifyAdmin, quesAdd);
router.get("/ques/:quizId", getAllQuestions);
router.get("/admin/ques/:quizId", verifyAdmin, getAdminQuestions);
router.put("/ques/:queId", verifyAdmin, updateQuestionById);
router.delete("/ques/:queId", verifyAdmin, deleteQuestionById);

// Quizzes
router.post("/quiz/add", verifyAdmin, createQuiz);
router.get("/quiz", fetchAllQuizzes);
router.put("/quiz/:quizId", verifyAdmin, editQuiz);
router.delete("/quiz/:quizId", verifyAdmin, removeQuiz);

// Flashcards
router.post("/flashcard/add", verifyAdmin, createFlashcard);
router.get("/flashcard", fetchAllFlashcards);
router.delete("/flashcard/:flashcardId", verifyAdmin, removeFlashcard);

// Results
router.post("/result/add", createResult);

export default router;
