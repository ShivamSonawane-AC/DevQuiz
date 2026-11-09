
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleLogin(e) {
    e.preventDefault();
    setError("");

    try {
      const res = await API.post("/auth/login", { email, password });

      if (res.data.role !== role) {
        setError("Please select the correct login type.");
        return;
      }

      localStorage.setItem("userToken", res.data.token);
      localStorage.setItem("userName", res.data.name);
      localStorage.setItem("userRole", res.data.role);

      window.dispatchEvent(new Event("authChanged"));
      navigate(role === "admin" ? "/admin" : "/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to login!");
    }
  }

  const inputStyle = {
    width: "100%",
    boxSizing: "border-box",
    margin: 0
  };

  return (
    <div style={{ maxWidth: "450px", margin: "80px auto", padding: "0 30px" }}>
      <h1 style={{ textAlign: "center" }}>Sign In</h1>
      <p style={{ textAlign: "center" }}>Select your login type</p>

      <div style={{ display: "flex", gap: "12px", marginBottom: "25px" }}>
        <button type="button" className={role === "student" ? "term-btn-solid" : "term-btn-outline"}
          onClick={() => { setRole("student"); setError(""); }}>
          Student
        </button>

        <button type="button" className={role === "admin" ? "term-btn-solid" : "term-btn-outline"}
          onClick={() => { setRole("admin"); setError(""); }}>
          Admin
        </button>
      </div>

      <div className="term-box">
        <h2>{role === "admin" ? "Admin Login" : "Student Login"}</h2>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <label>Email</label>
          <input
            style={inputStyle}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
            required
          />

          <label>Password</label>
          <input
            style={inputStyle}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            required
          />

          <button type="submit" className="term-btn-solid">
            Login
          </button>
        </form>
      </div>

      {role === "student" && (
        <p style={{ textAlign: "center", marginTop: "24px" }}>
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      )}
    </div>
  );
}

export default Login;
