
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

function Login() {
  const navigate = useNavigate();

  const [loginRole, setLoginRole] = useState("student");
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

      if (response.data.role !== loginRole) {
        setErrorMessage(
          `This account is not registered as ${loginRole}. Please select the correct login option.`
        );
        return;
      }

      localStorage.setItem("userToken", response.data.token);
      localStorage.setItem("userName", response.data.name);
      localStorage.setItem("userRole", response.data.role);

      window.dispatchEvent(new Event("authChanged"));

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
        <p style={{ color: "var(--text-muted)" }}>
          Select your login type to continue
        </p>
      </div>

      <div style={{
        display: "flex",
        gap: "12px",
        marginBottom: "25px"
      }}>
        <button
          type="button"
          className={loginRole === "student" ? "term-btn-solid" : "term-btn-outline"}
          onClick={() => {
            setLoginRole("student");
            setErrorMessage("");
          }}
          style={{ flex: 1, padding: "12px" }}
        >
          Student Login
        </button>

        <button
          type="button"
          className={loginRole === "admin" ? "term-btn-solid" : "term-btn-outline"}
          onClick={() => {
            setLoginRole("admin");
            setErrorMessage("");
          }}
          style={{ flex: 1, padding: "12px" }}
        >
          Admin Login
        </button>
      </div>

      <div className="term-box">
        <h2 style={{ marginBottom: "20px", textAlign: "center" }}>
          {loginRole === "admin" ? "Admin Sign In" : "Student Sign In"}
        </h2>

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
              placeholder="Enter your email"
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
            {loginRole === "admin" ? "Login as Admin" : "Login as Student"}
          </button>
        </form>
      </div>

      {loginRole === "student" && (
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
      )}
    </div>
  );
}

export default Login;
