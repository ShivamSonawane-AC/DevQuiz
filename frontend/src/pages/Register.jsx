
import { useState } from "react";
import { Link, useNavigate, Navigate } from "react-router-dom";
import API from "../api";

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  const token = localStorage.getItem("userToken");
  const role = localStorage.getItem("userRole");

  async function handleRegister(e) {
    e.preventDefault();
    setError(false);

    try {
      await API.post("/auth/register", { name, email, password });
      setMessage("Account created successfully!");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setError(true);
      setMessage(err.response?.data?.message || "Registration failed!");
    }
  }

  if (token) return <Navigate to={role === "admin" ? "/admin" : "/dashboard"} />;

  const style = { width: "100%", boxSizing: "border-box", margin: 0 };

  return (
    <div style={{ maxWidth: "450px", margin: "60px auto", padding: "0 30px" }}>
      <h1 style={{ textAlign: "center" }}>Create Account</h1>
      <div className="term-box">
        {message && <p style={{ color: error ? "red" : "green" }}>{message}</p>}

        <form onSubmit={handleRegister} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <label>Full Name</label>
          <input style={style} value={name} onChange={e => setName(e.target.value)} placeholder="Enter your full name" required />

          <label>Email Address</label>
          <input style={style} type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email" required />

          <label>Password</label>
          <input style={style} type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Create password" required />

          <button className="term-btn-solid">Register</button>
        </form>
      </div>

      <p style={{ textAlign: "center", marginTop: "20px" }}>
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </div>
  );
}

export default Register;
