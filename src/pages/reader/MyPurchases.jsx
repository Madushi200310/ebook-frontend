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
      <h1 style={titleStyle}>My Purchased Books</h1>
      <p style={subtitleStyle}>All the books you have purchased</p>

      {loading ? (
        <p style={loadingStyle}>Loading...</p>
      ) : purchases.length === 0 ? (
        <div style={emptyStyle}>
          <p style={{ fontSize: "3rem" }}>📚</p>
          <p style={{ color: "#718096" }}>You have not purchased any books yet.</p>
          <button
            onClick={() => navigate("/")}
            style={buttonStyle}
          >
            Browse Stories
          </button>
        </div>
      ) : (
        <div style={gridStyle}>
          {purchases.map((purchase) => (
            <div key={purchase.id} style={cardStyle}>
              <h3 style={cardTitleStyle}>{purchase.story.title}</h3>
              <p style={cardDescStyle}>
                {purchase.story.description || "No description available."}
              </p>
              <div style={cardFooterStyle}>
                <span style={priceStyle}>
                  Paid: LKR {purchase.amountPaid}
                </span>
                <button
                  onClick={() => navigate(`/story/${purchase.story.id}`)}
                  style={buttonStyle}
                >
                  Read Now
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
};
const emptyStyle = {
  textAlign: "center",
  marginTop: "80px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "16px",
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
  color: "#7B9E87",
  fontWeight: "bold",
  fontSize: "0.9rem",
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