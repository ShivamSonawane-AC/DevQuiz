
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    try {
      const response = await API.post("/auth/login", {
        email,
        password
      });

      localStorage.setItem("userToken", response.data.token);
      localStorage.setItem("userName", response.data.name);
      localStorage.setItem("userRole", response.data.role);

      if (response.data.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }

    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Unable to login!"
      );
    }
  };

  return (
    <div style={{ maxWidth: "450px", margin: "80px auto", padding: "0 30px" }}>
      <div style={{ marginBottom: "30px", textAlign: "center" }}>
        <h1 style={{ fontSize: "36px" }}>Sign In</h1>
      </div>

      <div className="term-box">
        {errorMessage && (
          <div style={{
            backgroundColor: "rgba(239, 68, 68, 0.1)",
            color: "#ef4444",
            padding: "10px",
            borderRadius: "6px",
            marginBottom: "20px",
            fontSize: "14px"
          }}>
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleLogin} style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px"
        }}>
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
              placeholder="Enter password"
              style={{ width: "100%" }}
              required
            />
          </div>

          <button
            type="submit"
            className="term-btn-solid"
            style={{ padding: "14px", marginTop: "10px" }}
          >
            Sign In
          </button>
        </form>
      </div>

      <div style={{ textAlign: "center", marginTop: "24px" }}>
        <p style={{ fontSize: "14px" }}>
          Don't have an account?{" "}
          <Link to="/register" style={{
            color: "var(--primary-blue)",
            textDecoration: "none"
          }}>
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
