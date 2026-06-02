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
      <h1 style={titleStyle}>Browse Stories</h1>
      <p style={subtitleStyle}>Discover amazing books from our authors</p>

      {loading ? (
        <p style={loadingStyle}>Loading stories...</p>
      ) : stories.length === 0 ? (
        <p style={loadingStyle}>No stories available yet.</p>
      ) : (
        <div style={gridStyle}>
          {stories.map((story) => (
            <div key={story.id} style={cardStyle}>
              <div style={cardTopStyle}>
                <span style={story.premium ? premiumBadge : freeBadge}>
                  {story.premium ? "Premium" : "Free"}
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
                  style={buttonStyle}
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
const titleStyle = {
  color: "#2D3748",
  fontFamily: "'Merriweather', serif",
  fontSize: "2rem",
  marginBottom: "8px",
};
const subtitleStyle = {
  color: "#718096",
  marginBottom: "32px",
  fontSize: "1rem",
};
const loadingStyle = {
  color: "#718096",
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
  backgroundColor: "#FFFFFF",
  borderRadius: "16px",
  padding: "24px",
  boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
  display: "flex",
  flexDirection: "column",
  gap: "12px",
};
const cardTopStyle = {
  display: "flex",
  justifyContent: "flex-end",
};
const premiumBadge = {
  backgroundColor: "#C4956A",
  color: "#FFFFFF",
  padding: "4px 10px",
  borderRadius: "20px",
  fontSize: "0.75rem",
  fontWeight: "bold",
};
const freeBadge = {
  backgroundColor: "#7B9E87",
  color: "#FFFFFF",
  padding: "4px 10px",
  borderRadius: "20px",
  fontSize: "0.75rem",
  fontWeight: "bold",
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
const cardFooterStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginTop: "8px",
};
const priceStyle = {
  color: "#C4956A",
  fontWeight: "bold",
  fontSize: "0.95rem",
};
const buttonStyle = {
  backgroundColor: "#4A7C7E",
  color: "#FFFFFF",
  padding: "8px 18px",
  borderRadius: "8px",
  border: "none",
  fontSize: "0.9rem",
  fontFamily: "'Lato', sans-serif",
  cursor: "pointer",
};