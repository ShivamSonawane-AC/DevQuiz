
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../api";

function QuizPage() {
  const { categoryId } = useParams();

  const [quiz, setQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadQuiz = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get("/auth/quiz");

        const foundQuiz = response.data.find(
          (item) =>
            item.category.toLowerCase() === categoryId.toLowerCase() ||
            item.title.toLowerCase() === categoryId.toLowerCase()
        );

        if (!foundQuiz) {
          setError("Quiz not found. Please ask the admin to add this quiz.");
          return;
        }

        setQuiz(foundQuiz);

        const questionResponse = await API.get(
          `/auth/ques/${foundQuiz.quizId}`
        );

        if (questionResponse.data.length === 0) {
          setError("No questions available in this quiz yet.");
          return;
        }

        setQuestions(questionResponse.data);
      } catch (error) {
        setError(
          error.response?.data?.message || "Unable to load quiz!"
        );
      } finally {
        setLoading(false);
      }
    };

    loadQuiz();
  }, [categoryId]);

  const handleSelectOption = (option) => {
    setAnswers({
      ...answers,
      [questions[currentIndex].queId]: option
    });
  };

  const handleSubmit = async () => {
    try {
      const answerList = questions.map((question) => ({
        queId: question.queId,
        answer: answers[question.queId] || ""
      }));

      const response = await API.post("/auth/result/add", {
        quizId: quiz.quizId,
        answers: answerList
      });

      setResult(response.data);
      setIsSubmitted(true);
    } catch (error) {
      setError(
        error.response?.data?.message || "Unable to submit quiz!"
      );
    }
  };

  if (loading) {
    return <p style={{ textAlign: "center", margin: "80px" }}>Loading quiz...</p>;
  }

  if (error) {
    return (
      <div style={{ maxWidth: "600px", margin: "80px auto", padding: "0 30px" }}>
        <div className="term-box">
          <h2>{error}</h2>
          <Link to="/dashboard" className="term-btn-outline">
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  if (isSubmitted) {
    return (
      <div style={{ maxWidth: "600px", margin: "80px auto", padding: "0 30px", textAlign: "center" }}>
        <div className="term-box">
          <h1 style={{ marginBottom: "10px", fontSize: "32px" }}>
            Assessment Complete
          </h1>

          <p style={{ marginBottom: "30px", color: "var(--text-muted)" }}>
            Subject: {quiz.category.toUpperCase()}
          </p>

          <div style={{ fontSize: "48px", fontWeight: "700", color: "var(--primary-blue)", marginBottom: "40px" }}>
            Score: {result.score} / {result.total_questions}
          </div>

          <Link to="/dashboard" className="term-btn-outline" style={{ display: "inline-block", width: "100%" }}>
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentIndex];

  return (
    <div style={{ maxWidth: "800px", margin: "40px auto 80px", padding: "0 30px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
        <h1 style={{ fontSize: "28px", margin: 0 }}>
          {quiz.category.toUpperCase()} Module
        </h1>

        <div className="badge-pill">
          Question {currentIndex + 1} of {questions.length}
        </div>
      </div>

      <div className="term-box" style={{ marginBottom: "30px" }}>
        <h2 style={{ fontSize: "20px", marginBottom: "24px", color: "var(--text-main)", fontWeight: "600" }}>
          {currentIndex + 1}. {currentQ.que}
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {[currentQ.opt1, currentQ.opt2, currentQ.opt3, currentQ.opt4]
            .filter(Boolean)
            .map((option, index) => {
              const isSelected = answers[currentQ.queId] === option;

              return (
                <button
                  key={index}
                  onClick={() => handleSelectOption(option)}
                  className={isSelected ? "term-btn-solid" : "term-btn-outline"}
                  style={{ textAlign: "left", width: "100%", padding: "14px 20px" }}
                >
                  {option}
                </button>
              );
            })}
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button
          onClick={() => setCurrentIndex(currentIndex - 1)}
          disabled={currentIndex === 0}
          className="term-btn-outline"
          style={{ opacity: currentIndex === 0 ? 0.5 : 1, width: "120px" }}
        >
          Previous
        </button>

        {currentIndex === questions.length - 1 ? (
          <button
            onClick={handleSubmit}
            disabled={!answers[currentQ.queId]}
            className="term-btn-solid"
            style={{ width: "200px" }}
          >
            Submit Assessment
          </button>
        ) : (
          <button
            onClick={() => setCurrentIndex(currentIndex + 1)}
            className="term-btn-solid"
            style={{ width: "120px" }}
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
}

export default QuizPage;
