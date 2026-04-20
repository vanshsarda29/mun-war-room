// src/components/Navbar.jsx
// Top navigation bar with app name and logout button

import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (err) {
      console.error("Logout failed:", err.message);
    }
  };

  return (
    <nav className="navbar" id="navbar">
      <div className="navbar-brand">
        <span className="navbar-icon">⚔️</span>
        <span className="navbar-title">MUN War Room Lite</span>
      </div>
      <button
        className="btn btn-logout"
        id="logout-btn"
        onClick={handleLogout}
      >
        Logout
      </button>
    </nav>
  );
};

export default Navbar;
