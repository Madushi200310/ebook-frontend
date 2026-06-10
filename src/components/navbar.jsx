import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  return (
    <nav style={{
      background: "linear-gradient(135deg, #1a1840 0%, #0f0e2a 100%)",
      padding: "14px 32px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      boxShadow: "0 2px 20px rgba(255, 107, 157, 0.15)",
      borderBottom: "1px solid rgba(255, 107, 157, 0.2)",
      position: "sticky",
      top: 0,
      zIndex: 1000,
    }}>
      <Link to="/" style={{
        fontFamily: "'Merriweather', serif",
        fontSize: "1.3rem",
        fontWeight: "bold",
        textDecoration: "none",
        background: "linear-gradient(90deg, #ff6b9d, #ff8c69)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}>
        📚 E-Book Platform
      </Link>

      <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
        {!user ? (
          <>
            <Link to="/login" style={linkStyle}>Login</Link>
            <Link to="/register" style={registerButtonStyle}>Register</Link>
          </>
        ) : (
          <>
            {user.role === "READER" && (
              <>
                <Link to="/" style={linkStyle}>Browse</Link>
                <Link to="/my-purchases" style={linkStyle}>My Books</Link>
              </>
            )}
            {user.role === "AUTHOR" && (
              <>
                <Link to="/dashboard" style={linkStyle}>Dashboard</Link>
                <Link to="/my-stories" style={linkStyle}>My Stories</Link>
                <Link to="/create-story" style={newStoryStyle}>+ New Story</Link>
              </>
            )}
            <span style={{
              color: "#4ecdc4",
              fontSize: "0.85rem",
              fontFamily: "'Lato', sans-serif",
            }}>
              👤 {user.fullName}
            </span>
            <button onClick={handleLogout} style={buttonStyle}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

const linkStyle = {
  color: "#E0D9FF",
  textDecoration: "none",
  fontSize: "0.95rem",
  fontFamily: "'Lato', sans-serif",
  transition: "color 0.3s",
  padding: "4px 8px",
  borderRadius: "6px",
};

const registerButtonStyle = {
  color: "#ff6b9d",
  textDecoration: "none",
  fontSize: "0.95rem",
  fontFamily: "'Lato', sans-serif",
  border: "1px solid #ff6b9d",
  padding: "6px 14px",
  borderRadius: "20px",
  transition: "all 0.3s",
};

const newStoryStyle = {
  color: "#ffffff",
  textDecoration: "none",
  fontSize: "0.95rem",
  fontFamily: "'Lato', sans-serif",
  background: "linear-gradient(135deg, #ff6b9d, #9b59b6)",
  padding: "6px 14px",
  borderRadius: "20px",
};

const buttonStyle = {
  background: "transparent",
  color: "#ff6b9d",
  border: "1px solid #ff6b9d",
  padding: "7px 16px",
  borderRadius: "20px",
  cursor: "pointer",
  fontFamily: "'Lato', sans-serif",
  fontSize: "0.9rem",
  transition: "all 0.3s",
};