import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyPurchases } from "../../api/purchaseApi";
import toast from "react-hot-toast";

export default function MyPurchases() {
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getMyPurchases()
      .then((res) => setPurchases(res.data.data))
      .catch(() => toast.error("Failed to load purchases."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={containerStyle}>

      {/* Header */}
      <div style={heroStyle}>
        <div>
          <h1 style={titleStyle}>My Purchased Books</h1>
          <p style={subtitleStyle}>All the books you have purchased</p>
        </div>
        <div style={badgeStyle}>
          📚 {purchases.length} {purchases.length === 1 ? "Book" : "Books"}
        </div>
      </div>

      {loading ? (
        <p style={loadingStyle}>✨ Loading your books...</p>
      ) : purchases.length === 0 ? (
        <div style={emptyStyle}>
          <div style={emptyIconStyle}>📚</div>
          <h3 style={emptyTitleStyle}>No purchases yet</h3>
          <p style={{ color: "#a89ec9", fontSize: "0.95rem" }}>
            You have not purchased any books yet.
          </p>
          <button
            onClick={() => navigate("/")}
            style={buttonStyle}
            onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
            onMouseLeave={e => e.currentTarget.style.opacity = "1"}
          >
            Browse Stories
          </button>
        </div>
      ) : (
        <div style={gridStyle}>
          {purchases.map((purchase) => (
            <div
              key={purchase.id}
              style={cardStyle}
              onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow = "0 12px 40px rgba(78,205,196,0.2)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.3)";
              }}
            >
              {/* Top bar */}
              <div style={cardTopBarStyle} />

              {/* Purchased badge */}
              <div style={purchasedBadgeStyle}>✅ Purchased</div>

              <h3 style={cardTitleStyle}>{purchase.story.title}</h3>
              <p style={cardDescStyle}>
                {purchase.story.description || "No description available."}
              </p>

              <div style={cardFooterStyle}>
                <span style={priceStyle}>
                  💰 LKR {purchase.amountPaid}
                </span>
                <button
                  onClick={() => navigate(`/story/${purchase.story.id}`)}
                  style={buttonStyle}
                  onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
                  onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                >
                  Read Now →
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
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "40px",
  padding: "32px",
  background: "linear-gradient(135deg, rgba(78,205,196,0.1), rgba(155,89,182,0.1))",
  borderRadius: "20px",
  border: "1px solid rgba(78,205,196,0.15)",
};

const titleStyle = {
  fontFamily: "'Merriweather', serif",
  fontSize: "2rem",
  marginBottom: "8px",
  background: "linear-gradient(90deg, #4ecdc4, #9b59b6)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

const subtitleStyle = {
  color: "#a89ec9",
  fontSize: "1rem",
  margin: "0",
};

const badgeStyle = {
  background: "linear-gradient(135deg, #4ecdc4, #9b59b6)",
  color: "#ffffff",
  padding: "10px 20px",
  borderRadius: "20px",
  fontSize: "0.95rem",
  fontFamily: "'Lato', sans-serif",
  fontWeight: "bold",
  whiteSpace: "nowrap",
};

const loadingStyle = {
  color: "#a89ec9",
  textAlign: "center",
  marginTop: "60px",
  fontSize: "1rem",
};

const emptyStyle = {
  textAlign: "center",
  marginTop: "80px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "16px",
};

const emptyIconStyle = {
  fontSize: "4rem",
  width: "100px",
  height: "100px",
  background: "linear-gradient(135deg, rgba(78,205,196,0.15), rgba(155,89,182,0.15))",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const emptyTitleStyle = {
  color: "#ffffff",
  fontFamily: "'Merriweather', serif",
  fontSize: "1.3rem",
  margin: "0",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
  gap: "24px",
};

const cardStyle = {
  background: "linear-gradient(145deg, #1a1840, #151330)",
  borderRadius: "20px",
  padding: "0 0 24px 0",
  boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  border: "1px solid rgba(78,205,196,0.1)",
  overflow: "hidden",
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
  cursor: "pointer",
};

const cardTopBarStyle = {
  width: "100%",
  height: "6px",
  background: "linear-gradient(90deg, #4ecdc4, #9b59b6)",
  marginBottom: "8px",
};

const purchasedBadgeStyle = {
  background: "linear-gradient(135deg, #4ecdc4, #2ecc71)",
  color: "#ffffff",
  padding: "4px 12px",
  borderRadius: "20px",
  fontSize: "0.75rem",
  fontWeight: "bold",
  alignSelf: "flex-start",
  marginLeft: "20px",
};

const cardTitleStyle = {
  color: "#ffffff",
  fontFamily: "'Merriweather', serif",
  fontSize: "1.1rem",
  margin: "0",
  padding: "0 20px",
};

const cardDescStyle = {
  color: "#a89ec9",
  fontSize: "0.9rem",
  lineHeight: "1.6",
  flexGrow: 1,
  padding: "0 20px",
};

const cardFooterStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginTop: "8px",
  padding: "0 20px",
};

const priceStyle = {
  color: "#4ecdc4",
  fontWeight: "bold",
  fontSize: "0.9rem",
};

const buttonStyle = {
  background: "linear-gradient(135deg, #4ecdc4, #9b59b6)",
  color: "#ffffff",
  padding: "8px 18px",
  borderRadius: "20px",
  border: "none",
  fontSize: "0.9rem",
  fontFamily: "'Lato', sans-serif",
  cursor: "pointer",
  transition: "opacity 0.3s",
  fontWeight: "bold",
};