import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ maxWidth: "1000px", margin: "80px auto", padding: "0 30px", textAlign: "center" }}>
      <div className="badge-pill" style={{ marginBottom: "30px" }}>
        DEVQUIZ PLATFORM
      </div>

      <h1 style={{ fontSize: "clamp(40px, 6vw, 72px)", color: "#0f172a" }}>
        Learn. Practice.
        <br />
        <span style={{ color: "#1d4ed8" }}>Test Your Skills.</span>
      </h1>

      <p style={{ fontSize: "18px", color: "#334155", lineHeight: "1.6", maxWidth: "700px", margin: "0 auto 50px" }}>
        Test your knowledge of programming through quizzes and flashcards.
        Improve your skills and learn new concepts with DevQuiz.
      </p>

      <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
        <Link to="/register" className="term-btn-solid" style={{ padding: "15px 40px" }}>
          Register Now
        </Link>

        <Link to="/login" className="term-btn-outline" style={{ padding: "15px 40px" }}>
          Sign In
        </Link>
      </div>
    </div>
  );
}

export default Home;