import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllStories } from "../../api/storyApi";
import toast from "react-hot-toast";

export default function Home() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getAllStories()
      .then((res) => setStories(res.data.data))
      .catch(() => toast.error("Failed to load stories."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={containerStyle}>
      {/* Hero Section */}
      <div style={heroStyle}>
        <h1 style={titleStyle}>Browse Stories</h1>
        <p style={subtitleStyle}>Discover amazing books from our authors</p>
      </div>

      {loading ? (
        <p style={loadingStyle}>✨ Loading stories...</p>
      ) : stories.length === 0 ? (
        <p style={loadingStyle}>No stories available yet.</p>
      ) : (
        <div style={gridStyle}>
          {stories.map((story) => (
            <div
              key={story.id}
              style={cardStyle}
              onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow = "0 12px 40px rgba(255, 107, 157, 0.2)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.3)";
              }}
            >
              <div style={cardTopStyle}>
                <span style={story.premium ? premiumBadge : freeBadge}>
                  {story.premium ? "⭐ Premium" : "✅ Free"}
                </span>
              </div>
              <h3 style={cardTitleStyle}>{story.title}</h3>
              <p style={cardDescStyle}>
                {story.description || "No description available."}
              </p>
              <div style={cardFooterStyle}>
                {story.premium && (
                  <span style={priceStyle}>LKR {story.price}</span>
                )}
                <button
                  onClick={() => navigate(`/story/${story.id}`)}
                  style={story.premium ? premiumButtonStyle : freeButtonStyle}
                  onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
                  onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                >
                  {story.premium ? "Buy & Read" : "Read Now"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const containerStyle = {
  maxWidth: "1100px",
  margin: "0 auto",
  padding: "40px 20px",
};

const heroStyle = {
  textAlign: "center",
  marginBottom: "48px",
  padding: "48px 20px",
  background: "linear-gradient(135deg, rgba(255,107,157,0.1), rgba(155,89,182,0.1))",
  borderRadius: "24px",
  border: "1px solid rgba(255,107,157,0.15)",
};

const titleStyle = {
  fontFamily: "'Merriweather', serif",
  fontSize: "2.5rem",
  marginBottom: "12px",
  background: "linear-gradient(90deg, #ff6b9d, #ff8c69)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

const subtitleStyle = {
  color: "#a89ec9",
  marginBottom: "0",
  fontSize: "1.05rem",
};

const loadingStyle = {
  color: "#a89ec9",
  textAlign: "center",
  marginTop: "60px",
  fontSize: "1rem",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
  gap: "24px",
};

const cardStyle = {
  background: "linear-gradient(145deg, #1a1840, #151330)",
  borderRadius: "16px",
  padding: "24px",
  boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  border: "1px solid rgba(255,107,157,0.1)",
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
  cursor: "pointer",
};

const cardTopStyle = {
  display: "flex",
  justifyContent: "flex-end",
};

const premiumBadge = {
  background: "linear-gradient(135deg, #ff8c69, #ff6b9d)",
  color: "#ffffff",
  padding: "4px 12px",
  borderRadius: "20px",
  fontSize: "0.75rem",
  fontWeight: "bold",
};

const freeBadge = {
  background: "linear-gradient(135deg, #4ecdc4, #2ecc71)",
  color: "#ffffff",
  padding: "4px 12px",
  borderRadius: "20px",
  fontSize: "0.75rem",
  fontWeight: "bold",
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
};

const cardFooterStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginTop: "8px",
};

const priceStyle = {
  color: "#ff8c69",
  fontWeight: "bold",
  fontSize: "0.95rem",
};

const premiumButtonStyle = {
  background: "linear-gradient(135deg, #ff6b9d, #9b59b6)",
  color: "#ffffff",
  padding: "8px 18px",
  borderRadius: "20px",
  border: "none",
  fontSize: "0.9rem",
  fontFamily: "'Lato', sans-serif",
  cursor: "pointer",
  transition: "opacity 0.3s",
};

const freeButtonStyle = {
  background: "linear-gradient(135deg, #4ecdc4, #2ecc71)",
  color: "#ffffff",
  padding: "8px 18px",
  borderRadius: "20px",
  border: "none",
  fontSize: "0.9rem",
  fontFamily: "'Lato', sans-serif",
  cursor: "pointer",
  transition: "opacity 0.3s",
};