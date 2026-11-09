import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ maxWidth: "1000px", margin: "80px auto", padding: "0 30px", textAlign: "center" }}>
      
      <div className="badge-pill" style={{ marginBottom: "30px" }}>
        MERN STACK PLATFORM
      </div>

      <h1 style={{
        fontSize: "clamp(40px, 6vw, 72px)", margin: "0 0 25px 0",
        fontWeight: "800", color: "#0f172a" 
      }}>
        Master Your Stack.<br/>
        <span style={{ color: "#1d4ed8" }}>Elevate Your Skills.</span>
      </h1>

      <p style={{ fontSize: "18px", color: "#334155", lineHeight: "1.6", maxWidth: "700px", margin: "0 auto 50px" }}>
        A professional full-stack assessment platform. Test your knowledge in HTML, CSS, JavaScript, C++, and DBMS. Track your performance and master core concepts.
      </p>

      <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
        <Link to="/register" className="term-btn-solid" style={{ width: "auto", padding: "15px 40px", fontSize: "18px" }}>
          Register Now
        </Link>
        <Link to="/login" className="term-btn-outline" style={{ width: "auto", padding: "15px 40px", fontSize: "18px" }}>
          Sign In
        </Link>
      </div>
    </div>
  );
}

export default Home;