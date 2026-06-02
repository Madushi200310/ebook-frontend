import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getStoryById } from "../../api/storyApi";
import { purchaseStory, hasAccess } from "../../api/purchaseApi";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";

export default function ReadStory() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [story, setStory] = useState(null);
  const [access, setAccess] = useState(false);
  const [loading, setLoading] = useState(true);
  const [purchasing, setPurchasing] = useState(false);

  useEffect(() => {
    getStoryById(id)
      .then((res) => {
        setStory(res.data.data);
      })
      .catch(() => toast.error("Failed to load story."))
      .finally(() => setLoading(false));

    if (user?.role === "READER") {
      hasAccess(id)
        .then((res) => setAccess(res.data.data))
        .catch(() => setAccess(false));
    }
  }, [id, user]);

  const handlePurchase = async () => {
    if (!user) {
      toast.error("Please login first.");
      navigate("/login");
      return;
    }
    setPurchasing(true);
    try {
      const transactionId = "TXN-" + Date.now();
      await purchaseStory({ storyId: id, transactionId });
      toast.success("Purchase successful! Enjoy reading.");
      setAccess(true);
    } catch (err) {
      toast.error(err.response?.data?.message || "Purchase failed.");
    } finally {
      setPurchasing(false);
    }
  };

  if (loading) return <p style={loadingStyle}>Loading story...</p>;
  if (!story)  return <p style={loadingStyle}>Story not found.</p>;

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <div>
          <span style={story.premium ? premiumBadge : freeBadge}>
            {story.premium ? "Premium" : "Free"}
          </span>
          <h1 style={titleStyle}>{story.title}</h1>
          <p style={descStyle}>{story.description}</p>
        </div>

        {story.premium && !access && (
          <div style={purchaseBoxStyle}>
            <p style={priceStyle}>LKR {story.price}</p>
            <button
              onClick={handlePurchase}
              disabled={purchasing}
              style={buttonStyle}
            >
              {purchasing ? "Processing..." : "Purchase to Read"}
            </button>
          </div>
        )}
      </div>

      {/* Show content if free or purchased */}
      {(!story.premium || access) ? (
        <div style={contentStyle}>
          {story.content}
        </div>
      ) : (
        <div style={lockedStyle}>
          <p style={{ fontSize: "3rem" }}>🔒</p>
          <p style={{ color: "#718096", fontSize: "1rem" }}>
            Purchase this story to read the full content.
          </p>
        </div>
      )}
    </div>
  );
}

const containerStyle = {
  maxWidth: "800px",
  margin: "0 auto",
  padding: "40px 20px",
};
const loadingStyle = {
  textAlign: "center",
  marginTop: "80px",
  color: "#718096",
};
const headerStyle = {
  backgroundColor: "#FFFFFF",
  borderRadius: "16px",
  padding: "32px",
  boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
  marginBottom: "24px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  gap: "20px",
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
const titleStyle = {
  color: "#2D3748",
  fontFamily: "'Merriweather', serif",
  fontSize: "1.8rem",
  margin: "12px 0 8px",
};
const descStyle = {
  color: "#718096",
  fontSize: "0.95rem",
  lineHeight: "1.6",
};
const purchaseBoxStyle = {
  textAlign: "center",
  minWidth: "150px",
};
const priceStyle = {
  color: "#C4956A",
  fontWeight: "bold",
  fontSize: "1.3rem",
  marginBottom: "10px",
};
const buttonStyle = {
  backgroundColor: "#4A7C7E",
  color: "#FFFFFF",
  padding: "10px 20px",
  borderRadius: "8px",
  border: "none",
  fontSize: "0.95rem",
  fontFamily: "'Lato', sans-serif",
  cursor: "pointer",
  whiteSpace: "nowrap",
};
const contentStyle = {
  backgroundColor: "#FFFFFF",
  borderRadius: "16px",
  padding: "32px",
  boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
  color: "#2D3748",
  fontSize: "1rem",
  lineHeight: "1.9",
  fontFamily: "'Lato', sans-serif",
  whiteSpace: "pre-wrap",
};
const lockedStyle = {
  backgroundColor: "#FFFFFF",
  borderRadius: "16px",
  padding: "60px 32px",
  boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
  textAlign: "center",
};