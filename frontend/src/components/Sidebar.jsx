import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../styles/Sidebar.css";

function Sidebar() {
  const navigate = useNavigate();
  const [showLogoutPopup, setShowLogoutPopup] = useState(false);

  const handleLogout = () => {
    localStorage.clear(); // Remove all stored user data
    navigate("/"); // Go to Login page
  };

  return (
    <div className="sidebar">

      <div className="logo">
        <h2>💰 CampusWallet</h2>
      </div>

      <ul className="menu">

        <li>
          <Link to="/dashboard">📊 Dashboard</Link>
        </li>

        <li>
          <Link to="/expenses">💸 Expenses</Link>
        </li>

        <li>
          <Link to="/budget">🎯 Budget</Link>
        </li>

        <li>
          <Link to="/ai-insights">🤖 AI Tips</Link>
        </li>

        <li>
          <Link to="/reports">📄 Reports</Link>
        </li>

        <li>
          <Link to="/profile">👤 Profile</Link>
        </li>

        <li
          onClick={() => setShowLogoutPopup(true)}
          style={{ cursor: "pointer" }}
          >
         🚪 Logout
        </li>

      </ul>
      {showLogoutPopup && (
  <div
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "rgba(0,0,0,.4)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 9999
    }}
  >
    <div
      style={{
        background: "#fff",
        width: "350px",
        padding: "25px",
        borderRadius: "15px",
        textAlign: "center",
        boxShadow: "0 10px 30px rgba(0,0,0,.2)"
      }}
    >
      <h2>🚪 Logout</h2>

      <p style={{ marginTop: "15px", color: "#666" }}>
        Are you sure you want to logout?
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "25px"
        }}
      >
        <button
          onClick={() => setShowLogoutPopup(false)}
          style={{
            width: "45%",
            padding: "10px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          Cancel
        </button>

        <button
          onClick={handleLogout}
          style={{
            width: "45%",
            padding: "10px",
            background: "#f44336",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          Logout
        </button>
      </div>
    </div>
  </div>
)}

    </div>
  );
}

export default Sidebar;