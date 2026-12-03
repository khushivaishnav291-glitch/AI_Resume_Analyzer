
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <span className="brand-icon">✦</span>
        <span className="brand-text">
          Resume<span>AI</span>
        </span>
      </Link>

      <nav>
        {user ? (
          <>
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `nav-link ${isActive ? "nav-active" : ""}`
              }
            >
              <span>⌂</span> Dashboard
            </NavLink>

            <NavLink
              to="/analyze"
              className={({ isActive }) =>
                `nav-link ${isActive ? "nav-active" : ""}`
              }
            >
              <span>✧</span> Analyze Resume
            </NavLink>

            <div className="nav-profile">
              <div className="profile-avatar">
                {user.name?.charAt(0).toUpperCase() || "U"}
              </div>
              <span className="nav-user">
                {user.name?.split(" ")[0] || "User"}
              </span>
            </div>

            <button
              className="btn btn-ghost btn-sm logout-btn"
              onClick={handleLogout}
            >
              ↪ Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" className="nav-link">
              Login
            </NavLink>

            <Link to="/register" className="btn btn-primary btn-sm">
              Get Started →
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
