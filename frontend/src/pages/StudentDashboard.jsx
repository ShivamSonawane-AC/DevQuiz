import { Link } from "react-router-dom";

function StudentDashboard() {
  const categories = [
    { id: "C++", desc: "Pointers, programming basics, and concepts." },
    { id: "HTML", desc: "Tags, forms, structure, and attributes." },
    { id: "Java", desc: "Java basics, OOP concepts, and programming." }
  ];

  return (
    <div style={{ maxWidth: "900px", margin: "40px auto", padding: "0 30px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px" }}>
        <div>
          <h1>Student Dashboard</h1>
          <p>Select a module to begin your quiz.</p>
        </div>

        <Link to="/flashcards" className="term-btn-outline">
          Study Flashcards
        </Link>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "24px" }}>
        {categories.map((cat) => (
          <div key={cat.id} className="term-box">
            <h3>{cat.id}</h3>
            <p>{cat.desc}</p>

            <Link
              to={`/quiz/${encodeURIComponent(cat.id)}`}
              className="term-btn-solid"
              style={{ width: "100%" }}
            >
              Start {cat.id} Quiz
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StudentDashboard;