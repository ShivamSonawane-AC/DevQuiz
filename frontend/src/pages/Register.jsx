
import { useState } from "react";
import { Link, useNavigate, Navigate } from "react-router-dom";
import API from "../api";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const token = localStorage.getItem("userToken");
  const role = localStorage.getItem("userRole");

  const handleRegister = async (e) => {
    e.preventDefault();
    setStatusMessage("Registering...");

    try {
      await API.post("/auth/register", { name, email, password });

      setIsError(false);
      setStatusMessage("Account created successfully! Redirecting...");

      setTimeout(() => navigate("/login"), 1500);
    } catch (error) {
      setIsError(true);
      setStatusMessage(
        error.response?.data?.message || "Unable to register user"
      );
    }
  };

  if (token) {
    return (
      <Navigate
        to={role === "admin" ? "/admin" : "/dashboard"}
        replace
      />
    );
  }

  return (
    <div style={{ maxWidth: "450px", margin: "60px auto 80px", padding: "0 30px" }}>
      <div style={{ marginBottom: "30px", textAlign: "center" }}>
        <h1 style={{ fontSize: "36px" }}>Create Account</h1>
      </div>

      <div className="term-box">
        {statusMessage && (
          <div style={{
            backgroundColor: isError
              ? "rgba(239, 68, 68, 0.1)"
              : "rgba(34, 197, 94, 0.1)",
            color: isError ? "#ef4444" : "#22c55e",
            padding: "10px",
            borderRadius: "6px",
            marginBottom: "20px",
            fontSize: "14px",
            border: `1px solid ${
              isError
                ? "rgba(239, 68, 68, 0.3)"
                : "rgba(34, 197, 94, 0.3)"
            }`
          }}>
            {statusMessage}
          </div>
        )}

        <form
          onSubmit={handleRegister}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px"
          }}
        >
          <div>
            <label>Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              style={{ width: "100%" }}
              required
            />
          </div>

          <div>
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@devquiz.com"
              style={{ width: "100%" }}
              required
            />
          </div>

          <div>
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create secure password"
              style={{ width: "100%" }}
              required
            />
          </div>

          <button
            type="submit"
            className="term-btn-solid"
            style={{ padding: "14px", marginTop: "10px" }}
          >
            Register
          </button>
        </form>
      </div>

      <div style={{ textAlign: "center", marginTop: "24px" }}>
        <p style={{ fontSize: "14px" }}>
          Already have an account?{" "}
          <Link
            to="/login"
            style={{
              color: "var(--primary-blue)",
              textDecoration: "none"
            }}
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
