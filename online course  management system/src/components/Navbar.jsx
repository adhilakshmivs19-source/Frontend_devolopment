import { Link } from "react-router-dom";
import { useState } from "react";
import "../assets/styles/navbar.css";
import ThemeToggle from "./ThemeToggle";

function Navbar() {
  const [dark, setDark] = useState(false);

  const changeTheme = () => {
    setDark(!dark);
    document.body.classList.toggle("dark");
  };

  return (
    <header className="navbar">
      <div className="logo">
        <h2>CourseHub</h2>
      </div>

      <nav>
        <ul className="nav-links">
          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/courses">Courses</Link>
          </li>

          <li>
            <Link to="/register">Register</Link>
          </li>

          <li>
            <Link to="/login">Login</Link>
          </li>

          <li>
            <Link to="/dashboard">Dashboard</Link>
          </li>
          <li>
            <Link to="/api-courses">API Courses</Link>
          </li>
        </ul>
      </nav>
      <ThemeToggle />

      <button
        className="theme-btn"
        onClick={changeTheme}
      >
        {dark ? "☀️" : "🌙"}
      </button>
    </header>
  );
}

export default Navbar;