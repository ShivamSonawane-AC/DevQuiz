
import { useState, useEffect } from "react";
import API from "../api";

function AdminDashboard() {
  const [tab, setTab] = useState("users");
  const [data, setData] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [quizId, setQuizId] = useState("");
  const [refresh, setRefresh] = useState(0);

  const fields = {
    users: ["name", "email", "role"],
    quizzes: ["title", "category", "description"],
    questions: ["que", "options", "correctAns"],
    flashcards: ["category", "question", "answer"]
  };

  const labels = {
    name: "Name", email: "Email", role: "Role",
    title: "Title", category: "Category", description: "Description",
    que: "Question", options: "Options", correctAns: "Answer",
    question: "Question", answer: "Answer"
  };

  useEffect(() => {
    API.get("/auth/quiz").then(res => {
      setQuizzes(res.data);
      if (res.data.length) setQuizId(String(res.data[0].quizId));
    }).catch(() => {});
  }, []);

  useEffect(() => {
    if (tab === "questions" && !quizId) return;

    const url = tab === "users" ? "/auth/users" :
      tab === "quizzes" ? "/auth/quiz" :
      tab === "questions" ? `/auth/admin/ques/${quizId}` : "/auth/flashcard";

    API.get(url).then(res => setData(res.data))
      .catch(() => alert("Unable to load data!"));
  }, [tab, quizId, refresh]);

  async function create() {
    let values = {};

    if (tab === "quizzes") {
      values = {
        title: prompt("Title:"),
        category: prompt("Category:"),
        description: prompt("Description:") || ""
      };
    } else if (tab === "questions") {
      values.quizId = Number(quizId);
      values.que = prompt("Question:");
      for (let i = 1; i <= 4; i++) values["opt" + i] = prompt("Option " + i + ":");
      values.correctAns = prompt("Correct answer:");
    } else {
      values.category = prompt("Category:");
      values.question = prompt("Question:");
      values.answer = prompt("Answer:");
    }

    if (Object.values(values).some(v => v === null || v === "")) return;

    const url = tab === "quizzes" ? "quiz" : tab === "questions" ? "ques" : "flashcard";

    try {
      await API.post(`/auth/${url}/add`, values);
      alert("Added successfully!");
      setRefresh(refresh + 1);
    } catch {
      alert("Unable to add!");
    }
  }

  async function edit(item) {
    let values = {};

    if (tab === "quizzes") {
      values.title = prompt("Title:", item.title);
      values.category = prompt("Category:", item.category);
      values.description = prompt("Description:", item.description);
    } else {
      values.que = prompt("Question:", item.que);
      for (let i = 1; i <= 4; i++) values["opt" + i] = prompt("Option " + i + ":", item["opt" + i]);
      values.correctAns = prompt("Correct answer:", item.correctAns);
    }

    if (Object.values(values).some(v => v === null || v === "")) return;

    const url = tab === "quizzes" ? "quiz" : "ques";
    const id = tab === "quizzes" ? item.quizId : item.queId;

    try {
      await API.put(`/auth/${url}/${id}`, values);
      alert("Updated!");
      setRefresh(refresh + 1);
    } catch {
      alert("Unable to update!");
    }
  }

  async function remove(item) {
    if (!confirm("Are you sure you want to delete?")) return;

    const url = tab === "quizzes" ? "quiz" : tab === "questions" ? "ques" : "flashcard";
    const id = tab === "quizzes" ? item.quizId : tab === "questions" ? item.queId : item.flashcardId;

    try {
      await API.delete(`/auth/${url}/${id}`);
      alert("Deleted!");
      setRefresh(refresh + 1);
    } catch {
      alert("Unable to delete!");
    }
  }

  return (
    <div style={{ maxWidth: "1200px", margin: "40px auto", padding: "0 30px" }}>
      <h1>Welcome, {localStorage.getItem("userName")}</h1>
      <p>Admin Control Panel</p>

      {Object.keys(fields).map(t => (
        <button key={t} onClick={() => setTab(t)}
          className={tab === t ? "term-btn-solid" : "term-btn-outline"}>{t}</button>
      ))}

      <div className="term-box">
        <h2>{tab} Database</h2>
        {tab !== "users" && <button className="term-btn-solid" onClick={create}>+ Add New</button>}

        {tab === "questions" && (
          <select value={quizId} onChange={e => setQuizId(e.target.value)}>
            {quizzes.map(q => <option key={q.quizId} value={q.quizId}>{q.title}</option>)}
          </select>
        )}

        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", textAlign: "left" }}>
            <thead>
              <tr>
                <th>ID</th>
                {fields[tab].map(f => <th key={f}>{labels[f]}</th>)}
                {tab !== "users" && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {data.map(item => {
                const id = tab === "users" ? item.id : tab === "quizzes" ? item.quizId :
                  tab === "questions" ? item.queId : item.flashcardId;

                return (
                  <tr key={id}>
                    <td>{id}</td>
                    {fields[tab].map(f => (
                      <td key={f}>{f === "options"
                        ? [item.opt1, item.opt2, item.opt3, item.opt4].filter(Boolean).join(", ")
                        : item[f]}</td>
                    ))}
                    {tab !== "users" && (
                      <td>
                        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                          {tab !== "flashcards" && <button onClick={() => edit(item)}>Edit</button>}
                          <button onClick={() => remove(item)}>Delete</button>
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })}
              {!data.length && <tr><td colSpan={fields[tab].length + (tab === "users" ? 1 : 2)}>No records found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
