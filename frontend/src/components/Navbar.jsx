import { NavLink, Link } from "react-router-dom";

function Navbar() {
  const storedName = localStorage.getItem("userName");

  const handleLogout = () => {
    localStorage.removeItem("userName");
    window.location.href = "/";
  };

  const navStyle = ({ isActive }) => ({
    color: isActive ? "var(--text-main)" : "var(--text-muted)",
    textDecoration: "none",
    fontWeight: isActive ? "600" : "400"
  });

  return (
    <header style={{ padding: "15px 30px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: "1400px", margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "18px", fontWeight: "700", color: "var(--text-main)" }}>
          DevQuiz Platform
        </div>

        <nav style={{ display: "flex", gap: "24px", alignItems: "center", fontSize: "15px" }}>
          <NavLink to="/" style={navStyle}>Home</NavLink>
          <NavLink to="/about" style={navStyle}>About</NavLink>
          <NavLink to="/contact" style={navStyle}>Contact</NavLink>
          
          <NavLink to="/dashboard" style={navStyle}>Dashboard</NavLink>
          <NavLink to="/admin" style={navStyle}>Admin Panel</NavLink>
          
          {!storedName ? (
            <>
              <Link to="/login" style={{ color: "var(--primary-blue)", textDecoration: "none", marginLeft: "15px", fontWeight: "600" }}>Log In</Link>
              <Link to="/register" className="term-btn-solid" style={{ marginLeft: "10px" }}>
                Sign Up
              </Link>
            </>
          ) : (
            <button onClick={handleLogout} className="term-btn-outline" style={{ marginLeft: "15px", padding: "8px 16px" }}>
              Log Out
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;