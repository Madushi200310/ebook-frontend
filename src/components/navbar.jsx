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
      backgroundColor: "#4A7C7E",
      padding: "14px 32px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
    }}>
      <Link to="/" style={{
        color: "#FFFFFF",
        fontFamily: "'Merriweather', serif",
        fontSize: "1.3rem",
        fontWeight: "bold",
        textDecoration: "none"
      }}>
        📚 E-Book Platform
      </Link>

      <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
        {!user ? (
          <>
            <Link to="/login" style={linkStyle}>Login</Link>
            <Link to="/register" style={linkStyle}>Register</Link>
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
                <Link to="/create-story" style={linkStyle}>+ New Story</Link>
              </>
            )}
            <span style={{ color: "#E0F0F0", fontSize: "0.85rem" }}>
              {user.fullName}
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
  color: "#E0F0F0",
  textDecoration: "none",
  fontSize: "0.95rem",
  fontFamily: "'Lato', sans-serif",
};

const buttonStyle = {
  backgroundColor: "#C4956A",
  color: "#FFFFFF",
  border: "none",
  padding: "8px 16px",
  borderRadius: "8px",
  cursor: "pointer",
  fontFamily: "'Lato', sans-serif",
  fontSize: "0.9rem",
};