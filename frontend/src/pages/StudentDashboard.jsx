
import { Link } from "react-router-dom";

function StudentDashboard() {
  const categories = [
    {
      id: "C++",
      name: "C++",
      desc: "Pointers, programming basics, and concepts."
    },
    {
      id: "HTML",
      name: "HTML",
      desc: "Tags, semantic structure, forms, and attributes."
    },
    {
      id: "Java",
      name: "Java",
      desc: "Java basics, OOP concepts, and programming."
    }
  ];

  return (
    <div style={{ maxWidth: "900px", margin: "40px auto", padding: "0 30px" }}>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px" }}>
        <div>
          <h1 style={{ fontSize: "32px", margin: "0 0 8px 0" }}>
            Student Dashboard
          </h1>
          <p style={{ margin: 0 }}>
            Select a module to begin your assessment.
          </p>
        </div>

        <Link to="/flashcards" className="term-btn-outline">
          Study Flashcards
        </Link>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "24px" }}>
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="term-box"
            style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}
          >
            <div style={{ marginBottom: "24px" }}>
              <h3 style={{ fontSize: "20px", margin: "0 0 10px 0", color: "var(--text-main)" }}>
                {cat.name}
              </h3>
              <p style={{ margin: 0, fontSize: "14px" }}>
                {cat.desc}
              </p>
            </div>

            <Link to={`/quiz/${encodeURIComponent(cat.id)}`} className="term-btn-solid" style={{ width: "100%" }}>
              Start {cat.name} Quiz
            </Link>
          </div>
        ))}
      </div>

    </div>
  );
}

export default StudentDashboard;
