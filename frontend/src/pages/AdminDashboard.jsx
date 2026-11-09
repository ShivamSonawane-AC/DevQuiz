
import { useState, useEffect } from "react";
import API from "../api";

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("users");
  const [users, setUsers] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [flashcards, setFlashcards] = useState([]);
  const [selectedQuiz, setSelectedQuiz] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const storedName = localStorage.getItem("userName") || "Admin";

  const tabs = [
    { id: "users", label: "Users" },
    { id: "quizzes", label: "Quizzes" },
    { id: "questions", label: "Questions" },
    { id: "flashcards", label: "Flashcards" }
  ];

  // Load quizzes for the question selection
  useEffect(() => {
    const loadQuizzes = async () => {
      try {
        const response = await API.get("/auth/quiz");
        setQuizzes(response.data);

        if (response.data.length > 0 && !selectedQuiz) {
          setSelectedQuiz(String(response.data[0].quizId));
        }
      } catch (error) {
        console.log(error);
      }
    };

    loadQuizzes();
  }, []);

  // Load data according to selected tab
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError("");

      try {
        if (activeTab === "users") {
          const response = await API.get("/auth/users");
          setUsers(response.data);
        }

        if (activeTab === "quizzes") {
          const response = await API.get("/auth/quiz");
          setQuizzes(response.data);
        }

        if (activeTab === "questions" && selectedQuiz) {
          const response = await API.get(
            `/auth/admin/ques/${selectedQuiz}`
          );
          setQuestions(response.data);
        }

        if (activeTab === "flashcards") {
          const response = await API.get("/auth/flashcard");
          setFlashcards(response.data);
        }
      } catch (error) {
        setError(
          error.response?.data?.message || "Unable to load records!"
        );
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [activeTab, selectedQuiz, refreshKey]);

  // Add quiz
  const addQuiz = async () => {
    const title = prompt("Enter quiz title:");
    if (!title) return;

    const category = prompt("Enter quiz category:");
    if (!category) return;

    const description = prompt("Enter quiz description:") || "";

    try {
      await API.post("/auth/quiz/add", {
        title,
        category,
        description
      });

      alert("Quiz added successfully!");
      setRefreshKey(refreshKey + 1);
    } catch (error) {
      alert(error.response?.data?.message || "Unable to add quiz!");
    }
  };

  // Edit quiz
  const editQuiz = async (quiz) => {
    const title = prompt("Enter new quiz title:", quiz.title);
    if (!title) return;

    const category = prompt("Enter new category:", quiz.category);
    if (!category) return;

    const description = prompt(
      "Enter new description:",
      quiz.description || ""
    );

    if (description === null) return;

    try {
      await API.put(`/auth/quiz/${quiz.quizId}`, {
        title,
        category,
        description
      });

      alert("Quiz updated successfully!");
      setRefreshKey(refreshKey + 1);
    } catch (error) {
      alert(error.response?.data?.message || "Unable to update quiz!");
    }
  };

  // Delete quiz
  const deleteQuiz = async (quizId) => {
    if (!confirm("Are you sure you want to delete this quiz?")) return;

    try {
      await API.delete(`/auth/quiz/${quizId}`);

      alert("Quiz deleted successfully!");
      setRefreshKey(refreshKey + 1);
    } catch (error) {
      alert(error.response?.data?.message || "Unable to delete quiz!");
    }
  };

  // Add question
  const addQuestion = async () => {
    if (!selectedQuiz) {
      alert("Please select a quiz first!");
      return;
    }

    const que = prompt("Enter question:");
    if (!que) return;

    const opt1 = prompt("Enter option 1:");
    if (!opt1) return;

    const opt2 = prompt("Enter option 2:");
    if (!opt2) return;

    const opt3 = prompt("Enter option 3:") || "";
    const opt4 = prompt("Enter option 4:") || "";

    const correctAns = prompt("Enter the correct answer:");
    if (!correctAns) return;

    try {
      await API.post("/auth/ques/add", {
        quizId: Number(selectedQuiz),
        que,
        opt1,
        opt2,
        opt3,
        opt4,
        correctAns
      });

      alert("Question added successfully!");
      setRefreshKey(refreshKey + 1);
    } catch (error) {
      alert(error.response?.data?.message || "Unable to add question!");
    }
  };

  // Edit question
  const editQuestion = async (question) => {
    const que = prompt("Enter question:", question.que);
    if (!que) return;

    const opt1 = prompt("Enter option 1:", question.opt1);
    if (!opt1) return;

    const opt2 = prompt("Enter option 2:", question.opt2);
    if (!opt2) return;

    const opt3 = prompt("Enter option 3:", question.opt3 || "");
    if (opt3 === null) return;

    const opt4 = prompt("Enter option 4:", question.opt4 || "");
    if (opt4 === null) return;

    const correctAns = prompt(
      "Enter correct answer:",
      question.correctAns
    );
    if (!correctAns) return;

    try {
      await API.put(`/auth/ques/${question.queId}`, {
        que,
        opt1,
        opt2,
        opt3,
        opt4,
        correctAns
      });

      alert("Question updated successfully!");
      setRefreshKey(refreshKey + 1);
    } catch (error) {
      alert(error.response?.data?.message || "Unable to update question!");
    }
  };

  // Delete question
  const deleteQuestion = async (queId) => {
    if (!confirm("Are you sure you want to delete this question?")) return;

    try {
      await API.delete(`/auth/ques/${queId}`);

      alert("Question deleted successfully!");
      setRefreshKey(refreshKey + 1);
    } catch (error) {
      alert(error.response?.data?.message || "Unable to delete question!");
    }
  };

  // Add flashcard
  const addFlashcard = async () => {
    const category = prompt("Enter flashcard category:");
    if (!category) return;

    const question = prompt("Enter flashcard question:");
    if (!question) return;

    const answer = prompt("Enter flashcard answer:");
    if (!answer) return;

    try {
      await API.post("/auth/flashcard/add", {
        category,
        question,
        answer
      });

      alert("Flashcard added successfully!");
      setRefreshKey(refreshKey + 1);
    } catch (error) {
      alert(error.response?.data?.message || "Unable to add flashcard!");
    }
  };

  // Delete flashcard
  const deleteFlashcard = async (flashcardId) => {
    if (!confirm("Are you sure you want to delete this flashcard?")) return;

    try {
      await API.delete(`/auth/flashcard/${flashcardId}`);

      alert("Flashcard deleted successfully!");
      setRefreshKey(refreshKey + 1);
    } catch (error) {
      alert(error.response?.data?.message || "Unable to delete flashcard!");
    }
  };

  const handleCreate = () => {
    if (activeTab === "quizzes") addQuiz();
    if (activeTab === "questions") addQuestion();
    if (activeTab === "flashcards") addFlashcard();
  };

  return (
    <div style={{ maxWidth: "1200px", margin: "40px auto 80px", padding: "0 30px" }}>

      <div style={{ marginBottom: "40px" }}>
        <h1 style={{ fontSize: "32px", margin: "0 0 8px 0" }}>
          Welcome, {storedName}
        </h1>
        <p style={{ margin: 0 }}>
          Admin Control Panel. Select a category below to manage records.
        </p>
      </div>

      <div style={{ display: "flex", gap: "12px", marginBottom: "24px", flexWrap: "wrap" }}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={activeTab === tab.id ? "term-btn-solid" : "term-btn-outline"}
            style={{ padding: "10px 20px" }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="term-box" style={{ minHeight: "400px" }}>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px", flexWrap: "wrap", gap: "12px" }}>
          <h2 style={{ fontSize: "20px", margin: 0, textTransform: "capitalize", color: "var(--text-main)" }}>
            {activeTab} Database
          </h2>

          {activeTab !== "users" && (
            <button
              onClick={handleCreate}
              className="term-btn-solid"
              style={{ padding: "8px 16px" }}
            >
              + Create New Record
            </button>
          )}
        </div>

        {activeTab === "questions" && (
          <div style={{ marginBottom: "20px" }}>
            <label style={{ marginRight: "12px" }}>Select Quiz:</label>
            <select
              value={selectedQuiz}
              onChange={(e) => setSelectedQuiz(e.target.value)}
              style={{ padding: "8px", maxWidth: "250px" }}
            >
              {quizzes.map((quiz) => (
                <option key={quiz.quizId} value={quiz.quizId}>
                  {quiz.title}
                </option>
              ))}
            </select>
          </div>
        )}

        {loading ? (
          <p style={{ textAlign: "center", padding: "30px" }}>
            Loading records...
          </p>
        ) : error ? (
          <p style={{ textAlign: "center", padding: "30px", color: "#ef4444" }}>
            {error}
          </p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "14px" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border-color)", color: "var(--text-main)" }}>
                  <th style={{ padding: "12px 16px" }}>ID</th>
                  <th style={{ padding: "12px 16px" }}>
                    {activeTab === "users" ? "Name" :
                     activeTab === "questions" ? "Question" :
                     activeTab === "flashcards" ? "Question" : "Title"}
                  </th>
                  <th style={{ padding: "12px 16px" }}>Details</th>
                  <th style={{ padding: "12px 16px", textAlign: "right" }}>Actions</th>
                </tr>
              </thead>

              <tbody>
                {activeTab === "users" && users.map((user) => (
                  <tr key={user.id} style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px" }}>{user.id}</td>
                    <td style={{ padding: "12px 16px" }}>{user.name}</td>
                    <td style={{ padding: "12px 16px" }}>
                      {user.email} ({user.role})
                    </td>
                    <td style={{ padding: "12px 16px", textAlign: "right" }}>
                      View only
                    </td>
                  </tr>
                ))}

                {activeTab === "quizzes" && quizzes.map((quiz) => (
                  <tr key={quiz.quizId} style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px" }}>{quiz.quizId}</td>
                    <td style={{ padding: "12px 16px" }}>{quiz.title}</td>
                    <td style={{ padding: "12px 16px" }}>
                      {quiz.category} - {quiz.description}
                    </td>
                    <td style={{ padding: "12px 16px", textAlign: "right" }}>
                      <button onClick={() => editQuiz(quiz)} className="term-btn-outline" style={{ padding: "6px 12px", marginRight: "8px" }}>
                        Edit
                      </button>
                      <button onClick={() => deleteQuiz(quiz.quizId)} className="term-btn-outline" style={{ padding: "6px 12px", color: "#ef4444", borderColor: "#ef4444" }}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {activeTab === "questions" && questions.map((question) => (
                  <tr key={question.queId} style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px" }}>{question.queId}</td>
                    <td style={{ padding: "12px 16px" }}>{question.que}</td>
                    <td style={{ padding: "12px 16px" }}>
                      {question.correctAns}
                    </td>
                    <td style={{ padding: "12px 16px", textAlign: "right" }}>
                      <button onClick={() => editQuestion(question)} className="term-btn-outline" style={{ padding: "6px 12px", marginRight: "8px" }}>
                        Edit
                      </button>
                      <button onClick={() => deleteQuestion(question.queId)} className="term-btn-outline" style={{ padding: "6px 12px", color: "#ef4444", borderColor: "#ef4444" }}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {activeTab === "flashcards" && flashcards.map((card) => (
                  <tr key={card.flashcardId} style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px" }}>{card.flashcardId}</td>
                    <td style={{ padding: "12px 16px" }}>{card.question}</td>
                    <td style={{ padding: "12px 16px" }}>
                      {card.category}
                    </td>
                    <td style={{ padding: "12px 16px", textAlign: "right" }}>
                      <button onClick={() => deleteFlashcard(card.flashcardId)} className="term-btn-outline" style={{ padding: "6px 12px", color: "#ef4444", borderColor: "#ef4444" }}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {(
                  (activeTab === "users" && users.length === 0) ||
                  (activeTab === "quizzes" && quizzes.length === 0) ||
                  (activeTab === "questions" && questions.length === 0) ||
                  (activeTab === "flashcards" && flashcards.length === 0)
                ) && (
                  <tr>
                    <td colSpan="4" style={{ padding: "30px", textAlign: "center", color: "var(--text-muted)" }}>
                      No records found in this category.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
