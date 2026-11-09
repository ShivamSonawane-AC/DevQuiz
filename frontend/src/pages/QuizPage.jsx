
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../api";

function QuizPage() {
  const { categoryId } = useParams();
  const [quiz, setQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadQuiz() {
      try {
        const res = await API.get("/auth/quiz");
        const found = res.data.find(q =>
          q.category.toLowerCase() === categoryId.toLowerCase() ||
          q.title.toLowerCase() === categoryId.toLowerCase()
        );

        if (!found) {
          setError("Quiz not found!");
          return;
        }

        setQuiz(found);
        const data = await API.get(`/auth/ques/${found.quizId}`);

        if (!data.data.length) {
          setError("No questions available!");
          return;
        }

        setQuestions(data.data);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load quiz!");
      } finally {
        setLoading(false);
      }
    }

    loadQuiz();
  }, [categoryId]);

  function selectAnswer(option) {
    setAnswers({ ...answers, [questions[index].queId]: option });
  }

  async function submitQuiz() {
    const missing = questions.findIndex(q => !answers[q.queId]);

    if (missing !== -1) {
      setIndex(missing);
      alert("Please answer all questions!");
      return;
    }

    try {
      const answerList = questions.map(q => ({
        queId: q.queId,
        answer: answers[q.queId]
      }));

      const res = await API.post("/auth/result/add", {
        quizId: quiz.quizId,
        answers: answerList
      });

      setResult(res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Unable to submit quiz!");
    }
  }

  if (loading) return <p>Loading quiz...</p>;

  if (error) return (
    <div className="term-box">
      <h2>{error}</h2>
      <Link to="/dashboard">Return to Dashboard</Link>
    </div>
  );

  if (result) return (
    <div className="term-box" style={{ maxWidth: "600px", margin: "80px auto", textAlign: "center" }}>
      <h1>Assessment Complete</h1>
      <p>Subject: {quiz.category}</p>
      <h2>Score: {result.score} / {result.total_questions}</h2>
      <Link to="/dashboard">Return to Dashboard</Link>
    </div>
  );

  const currentQ = questions[index];

  return (
    <div style={{ maxWidth: "800px", margin: "40px auto", padding: "0 30px" }}>
      <h1>{quiz.category} Quiz</h1>
      <p>Question {index + 1} of {questions.length}</p>

      <div className="term-box">
        <h2>{index + 1}. {currentQ.que}</h2>
        {[currentQ.opt1, currentQ.opt2, currentQ.opt3, currentQ.opt4].filter(Boolean).map((option, i) => (
          <button key={i} onClick={() => selectAnswer(option)}
            className={answers[currentQ.queId] === option ? "term-btn-solid" : "term-btn-outline"}
            style={{ display: "block", width: "100%", marginBottom: "12px", textAlign: "left" }}>
            {answers[currentQ.queId] === option ? "✓ " : ""}{option}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px" }}>
        <button className="term-btn-outline" disabled={index === 0} onClick={() => setIndex(index - 1)}>Previous</button>
        {index === questions.length - 1
          ? <button className="term-btn-solid" onClick={submitQuiz}>Submit Quiz</button>
          : <button className="term-btn-solid" onClick={() => setIndex(index + 1)}>Next</button>}
      </div>
    </div>
  );
}

export default QuizPage;
