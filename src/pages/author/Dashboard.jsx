import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const cards = [
    {
      icon: "📝",
      title: "Create New Story",
      desc: "Write and publish a new story for your readers",
      button: "Create Story",
      path: "/create-story",
      gradient: "linear-gradient(135deg, #ff6b9d, #9b59b6)",
      glow: "rgba(255,107,157,0.2)",
    },
    {
      icon: "📚",
      title: "My Stories",
      desc: "View and manage all your published and draft stories",
      button: "View Stories",
      path: "/my-stories",
      gradient: "linear-gradient(135deg, #ff8c69, #ff6b9d)",
      glow: "rgba(255,140,105,0.2)",
    },
    {
      icon: "🌐",
      title: "Browse All Stories",
      desc: "See what other authors are publishing on the platform",
      button: "Browse",
      path: "/",
      gradient: "linear-gradient(135deg, #4ecdc4, #9b59b6)",
      glow: "rgba(78,205,196,0.2)",
    },
  ];

  return (
    <div style={containerStyle}>

      {/* Welcome Hero */}
      <div style={heroStyle}>
        <div style={avatarStyle}>
          {user?.fullName?.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 style={titleStyle}>Welcome, {user?.fullName}! 👋</h1>
          <p style={subtitleStyle}>Manage your stories from here</p>
        </div>
      </div>

      {/* Stats Row */}
      <div style={statsRowStyle}>
        <div style={statCardStyle}>
          <span style={statNumberStyle}>✍️</span>
          <span style={statLabelStyle}>Author</span>
        </div>
        <div style={statCardStyle}>
          <span style={statNumberStyle}>📖</span>
          <span style={statLabelStyle}>Your Stories</span>
        </div>
        <div style={statCardStyle}>
          <span style={statNumberStyle}>🚀</span>
          <span style={statLabelStyle}>Publishing</span>
        </div>
      </div>

      {/* Action Cards */}
      <div style={gridStyle}>
        {cards.map((card, index) => (
          <div
            key={index}
            style={cardStyle}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow = `0 16px 40px ${card.glow}`;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.3)";
            }}
          >
            {/* Top gradient bar */}
            <div style={{ ...cardTopBarStyle, background: card.gradient }} />

            <p style={iconStyle}>{card.icon}</p>
            <h3 style={cardTitleStyle}>{card.title}</h3>
            <p style={cardDescStyle}>{card.desc}</p>
            <button
              onClick={() => navigate(card.path)}
              style={{ ...buttonStyle, background: card.gradient }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >
              {card.button}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const containerStyle = {
  maxWidth: "1100px",
  margin: "0 auto",
  padding: "40px 20px",
};

const heroStyle = {
  display: "flex",
  alignItems: "center",
  gap: "20px",
  marginBottom: "36px",
  padding: "32px",
  background: "linear-gradient(135deg, rgba(255,107,157,0.1), rgba(155,89,182,0.1))",
  borderRadius: "20px",
  border: "1px solid rgba(255,107,157,0.15)",
};

const avatarStyle = {
  width: "60px",
  height: "60px",
  borderRadius: "50%",
  background: "linear-gradient(135deg, #ff6b9d, #9b59b6)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "1.5rem",
  fontWeight: "bold",
  color: "#ffffff",
  flexShrink: 0,
};

const titleStyle = {
  fontFamily: "'Merriweather', serif",
  fontSize: "1.8rem",
  marginBottom: "6px",
  background: "linear-gradient(90deg, #ff6b9d, #ff8c69)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

const subtitleStyle = {
  color: "#a89ec9",
  fontSize: "1rem",
  margin: "0",
};

const statsRowStyle = {
  display: "flex",
  gap: "16px",
  marginBottom: "36px",
};

const statCardStyle = {
  flex: 1,
  background: "linear-gradient(145deg, #1a1840, #151330)",
  borderRadius: "14px",
  padding: "16px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "6px",
  border: "1px solid rgba(255,107,157,0.1)",
};

const statNumberStyle = {
  fontSize: "1.8rem",
};

const statLabelStyle = {
  color: "#a89ec9",
  fontSize: "0.85rem",
  fontFamily: "'Lato', sans-serif",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
  gap: "24px",
};

const cardStyle = {
  background: "linear-gradient(145deg, #1a1840, #151330)",
  borderRadius: "20px",
  padding: "0 0 28px 0",
  boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
  gap: "12px",
  border: "1px solid rgba(255,107,157,0.1)",
  overflow: "hidden",
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
  cursor: "pointer",
};

const cardTopBarStyle = {
  width: "100%",
  height: "6px",
  marginBottom: "16px",
};

const iconStyle = {
  fontSize: "2.5rem",
  margin: "0",
};

const cardTitleStyle = {
  color: "#ffffff",
  fontFamily: "'Merriweather', serif",
  fontSize: "1.1rem",
  margin: "0",
};

const cardDescStyle = {
  color: "#a89ec9",
  fontSize: "0.9rem",
  lineHeight: "1.6",
  flexGrow: 1,
  padding: "0 20px",
};

const buttonStyle = {
  color: "#ffffff",
  padding: "10px 28px",
  borderRadius: "20px",
  border: "none",
  fontSize: "0.95rem",
  fontFamily: "'Lato', sans-serif",
  cursor: "pointer",
  marginTop: "8px",
  transition: "opacity 0.3s",
  fontWeight: "bold",
};