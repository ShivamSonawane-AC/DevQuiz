
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import StudentDashboard from "./pages/StudentDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import QuizPage from "./pages/QuizPage";
import Flashcards from "./pages/Flashcards";
import About from "./pages/About";
import Contact from "./pages/Contact";

function ProtectedRoute({ children, role }) {
  const token = localStorage.getItem("userToken");
  const userRole = localStorage.getItem("userRole");

  if (!token) return <Navigate to="/login" />;

  if (role && role !== userRole) {
    return <Navigate to={userRole === "admin" ? "/admin" : "/dashboard"} />;
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={
          <ProtectedRoute role="student">
            <StudentDashboard />
          </ProtectedRoute>
        } />

        <Route path="/admin" element={
          <ProtectedRoute role="admin">
            <AdminDashboard />
          </ProtectedRoute>
        } />

        <Route path="/quiz/:categoryId" element={
          <ProtectedRoute role="student">
            <QuizPage />
          </ProtectedRoute>
        } />

        <Route path="/flashcards" element={
          <ProtectedRoute>
            <Flashcards />
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
