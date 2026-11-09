
import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";

function Navbar() {
  const [userName, setUserName] = useState(localStorage.getItem("userName"));
  const [userRole, setUserRole] = useState(localStorage.getItem("userRole"));

  useEffect(() => {
    function updateNavbar() {
      setUserName(localStorage.getItem("userName"));
      setUserRole(localStorage.getItem("userRole"));
    }

    window.addEventListener("authChanged", updateNavbar);

    return () => window.removeEventListener("authChanged", updateNavbar);
  }, []);

  function logout() {
    localStorage.removeItem("userName");
    localStorage.removeItem("userToken");
    localStorage.removeItem("userRole");

    window.dispatchEvent(new Event("authChanged"));
    window.location.href = "/";
  }

  const navStyle = ({ isActive }) => ({
    color: isActive ? "var(--text-main)" : "var(--text-muted)",
    textDecoration: "none",
    fontWeight: isActive ? "600" : "400"
  });

  return (
    <header style={{ padding: "15px 30px" }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        maxWidth: "1400px",
        margin: "auto"
      }}>
        <b style={{ fontSize: "18px", color: "var(--text-main)" }}>
          DevQuiz Platform
        </b>

        <nav style={{ display: "flex", gap: "24px", alignItems: "center" }}>
          <NavLink to="/" style={navStyle}>Home</NavLink>
          <NavLink to="/about" style={navStyle}>About</NavLink>
          <NavLink to="/contact" style={navStyle}>Contact</NavLink>

          {userName && userRole === "student" && (
            <NavLink to="/dashboard" style={navStyle}>Dashboard</NavLink>
          )}

          {userName && userRole === "admin" && (
            <NavLink to="/admin" style={navStyle}>Admin Panel</NavLink>
          )}

          {!userName ? (
            <>
              <Link to="/login">Log In</Link>
              <Link to="/register" className="term-btn-solid">Sign Up</Link>
            </>
          ) : (
            <button onClick={logout} className="term-btn-outline">
              Log Out
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
