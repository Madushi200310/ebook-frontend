import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Welcome, {user?.fullName}!</h1>
      <p style={subtitleStyle}>Manage your stories from here</p>

      <div style={gridStyle}>
        <div style={cardStyle}>
          <p style={iconStyle}>📝</p>
          <h3 style={cardTitleStyle}>Create New Story</h3>
          <p style={cardDescStyle}>
            Write and publish a new story for your readers
          </p>
          <button
            onClick={() => navigate("/create-story")}
            style={buttonStyle}
          >
            Create Story
          </button>
        </div>

        <div style={cardStyle}>
          <p style={iconStyle}>📚</p>
          <h3 style={cardTitleStyle}>My Stories</h3>
          <p style={cardDescStyle}>
            View and manage all your published and draft stories
          </p>
          <button
            onClick={() => navigate("/my-stories")}
            style={buttonStyle}
          >
            View Stories
          </button>
        </div>

        <div style={cardStyle}>
          <p style={iconStyle}>🌐</p>
          <h3 style={cardTitleStyle}>Browse All Stories</h3>
          <p style={cardDescStyle}>
            See what other authors are publishing on the platform
          </p>
          <button
            onClick={() => navigate("/")}
            style={buttonStyle}
          >
            Browse
          </button>
        </div>
      </div>
    </div>
  );
}

const containerStyle = {
  maxWidth: "1100px",
  margin: "0 auto",
  padding: "40px 20px",
};
const titleStyle = {
  color: "#2D3748",
  fontFamily: "'Merriweather', serif",
  fontSize: "2rem",
  marginBottom: "8px",
};
const subtitleStyle = {
  color: "#718096",
  marginBottom: "40px",
  fontSize: "1rem",
};
const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
  gap: "24px",
};
const cardStyle = {
  backgroundColor: "#FFFFFF",
  borderRadius: "16px",
  padding: "32px 24px",
  boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
  gap: "12px",
};
const iconStyle = {
  fontSize: "2.5rem",
  margin: "0",
};
const cardTitleStyle = {
  color: "#2D3748",
  fontFamily: "'Merriweather', serif",
  fontSize: "1.1rem",
  margin: "0",
};
const cardDescStyle = {
  color: "#718096",
  fontSize: "0.9rem",
  lineHeight: "1.5",
  flexGrow: 1,
};
const buttonStyle = {
  backgroundColor: "#4A7C7E",
  color: "#FFFFFF",
  padding: "10px 24px",
  borderRadius: "8px",
  border: "none",
  fontSize: "0.95rem",
  fontFamily: "'Lato', sans-serif",
  cursor: "pointer",
  marginTop: "8px",
};