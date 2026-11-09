# DevQuiz – Simple Syntax Quiz & Flashcard App

DevQuiz is a simple web application made for students to practice programming concepts through quizzes and flashcards.

## Features

- Student Registration and Login
- Admin and Student roles
- Programming quizzes
- Automatic score calculation
- Quiz results saved in the database
- Flashcards for revision
- Admin can manage quizzes and questions
- Contact Us page

## Technologies Used

**Frontend:**
- React.js
- HTML
- CSS
- JavaScript

**Backend:**
- Node.js
- Express.js

**Database:**
- MySQL

## Categories

- JavaScript
- Java
- C++
- HTML

## Project Structure

```text
DevQuiz/
├── backend/
└── frontend/
```

## How to Run the Project

**1. Clone the repository**

```bash
git clone https://github.com/ShivamSonawane-AC/DevQuiz.git
cd DevQuiz
```

**2. Start the backend**

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` and add your local MySQL password and other required database settings.

Then run:

```bash
npm start
```

**3. Start the frontend**

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Make sure MySQL is running and the DEVQUIZ database is created before starting the application.

## Project Purpose

This project was developed as a WPT mini project to help students improve their programming knowledge through quizzes and flashcards.
