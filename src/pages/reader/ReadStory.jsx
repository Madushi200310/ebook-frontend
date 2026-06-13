import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getStoryById } from "../../api/storyApi";
import { purchaseStory, hasAccess } from "../../api/purchaseApi";
import { submitFeedback, getFeedbackByStory } from "../../api/feedbackApi";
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
  const [feedbacks, setFeedbacks] = useState([]);
  const [feedbackForm, setFeedbackForm] = useState({ comment: "", rating: 5 });
  const [submittingFeedback, setSubmittingFeedback] = useState(false);

  useEffect(() => {
    getStoryById(id)
      .then((res) => setStory(res.data.data))
      .catch(() => toast.error("Failed to load story."))
      .finally(() => setLoading(false));

    if (user?.role === "READER") {
      hasAccess(id)
        .then((res) => setAccess(res.data.data))
        .catch(() => setAccess(false));
    }

    getFeedbackByStory(id)
      .then((res) => setFeedbacks(res.data.data || []))
      .catch(() => {});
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

  const handleFeedbackSubmit = async () => {
    if (!feedbackForm.comment.trim()) {
      toast.error("Please write a comment.");
      return;
    }
    setSubmittingFeedback(true);
    try {
      await submitFeedback({ storyId: id, ...feedbackForm });
      toast.success("Feedback submitted!");
      setFeedbackForm({ comment: "", rating: 5 });
      const res = await getFeedbackByStory(id);
      setFeedbacks(res.data.data || []);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to submit feedback.");
    } finally {
      setSubmittingFeedback(false);
    }
  };

  if (loading) return <p style={loadingStyle}>✨ Loading story...</p>;
  if (!story) return <p style={loadingStyle}>Story not found.</p>;

  return (
    <div style={containerStyle}>

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        style={backButtonStyle}
        onMouseEnter={e => e.currentTarget.style.borderColor = "#ff6b9d"}
        onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"}
      >
        ← Back
      </button>

      {/* Header Card */}
      <div style={headerStyle}>
        <div style={{ flex: 1 }}>
          <span style={story.premium ? premiumBadge : freeBadge}>
            {story.premium ? "⭐ Premium" : "✅ Free"}
          </span>
          <h1 style={titleStyle}>{story.title}</h1>
          <p style={descStyle}>{story.description}</p>
        </div>

        {/* Purchase Box */}
        {story.premium && !access && (
          <div style={purchaseBoxStyle}>
            <div style={priceTagStyle}>
              <span style={priceStyle}>LKR {story.price}</span>
            </div>
            <button
              onClick={handlePurchase}
              disabled={purchasing}
              style={buttonStyle}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >
              {purchasing ? "Processing..." : "🔓 Purchase to Read"}
            </button>
            <p style={purchaseNoteStyle}>One-time payment</p>
          </div>
        )}

        {/* Access granted badge */}
        {story.premium && access && (
          <div style={accessGrantedStyle}>
            <span style={{ fontSize: "1.5rem" }}>✅</span>
            <span style={{ color: "#4ecdc4", fontWeight: "bold", fontSize: "0.9rem" }}>
              Purchased
            </span>
          </div>
        )}
      </div>

      {/* Content or Locked */}
      {(!story.premium || access) ? (
        <div style={contentStyle}>
          <div style={readingHeaderStyle}>
            <span style={readingLabelStyle}>📖 Reading</span>
            <span style={readingTitleStyle}>{story.title}</span>
          </div>
          <div style={contentTextStyle}>
            {story.content}
          </div>
        </div>
      ) : (
        <div style={lockedStyle}>
          <div style={lockIconStyle}>🔒</div>
          <h3 style={lockedTitleStyle}>Premium Content</h3>
          <p style={{ color: "#a89ec9", fontSize: "1rem", marginBottom: "24px" }}>
            Purchase this story to read the full content.
          </p>
          <button
            onClick={handlePurchase}
            disabled={purchasing}
            style={buttonStyle}
            onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
            onMouseLeave={e => e.currentTarget.style.opacity = "1"}
          >
            {purchasing ? "Processing..." : "🔓 Unlock for LKR " + story.price}
          </button>
        </div>
      )}

      {/* Feedback Section */}
      <div style={feedbackSectionStyle}>
        <h3 style={feedbackTitleStyle}>💬 Reader Feedback</h3>

        {/* Submit form — only for readers who have access */}
        {user?.role === "READER" && (!story.premium || access) && (
          <div style={feedbackFormStyle}>
            <p style={feedbackFormLabelStyle}>Leave your feedback</p>
            <div style={{ display: "flex", gap: "8px", marginBottom: "10px" }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  onClick={() => setFeedbackForm({ ...feedbackForm, rating: star })}
                  style={{
                    fontSize: "1.5rem",
                    cursor: "pointer",
                    opacity: feedbackForm.rating >= star ? 1 : 0.3,
                  }}
                >
                  ⭐
                </span>
              ))}
            </div>
            <textarea
              placeholder="Share your thoughts about this story..."
              value={feedbackForm.comment}
              onChange={(e) => setFeedbackForm({ ...feedbackForm, comment: e.target.value })}
              rows={3}
              style={feedbackInputStyle}
            />
            <button
              onClick={handleFeedbackSubmit}
              disabled={submittingFeedback}
              style={feedbackButtonStyle}
            >
              {submittingFeedback ? "Submitting..." : "Submit Feedback"}
            </button>
          </div>
        )}

        {/* Display feedbacks */}
        {feedbacks.length === 0 ? (
          <p style={{ color: "#a89ec9", fontSize: "0.9rem" }}>No feedback yet. Be the first!</p>
        ) : (
          feedbacks.map((fb) => (
            <div key={fb.id} style={feedbackCardStyle}>

              {/* Reader name and rating */}
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                <span style={{ color: "#ff6b9d", fontWeight: "bold", fontSize: "0.9rem" }}>
                  👤 {fb.reader.fullName}
                </span>
                <span style={{ color: "#ff8c69", fontSize: "0.85rem" }}>
                  {"⭐".repeat(fb.rating)}
                </span>
              </div>

              {/* Reader comment */}
              <p style={{ color: "#e0d9ff", fontSize: "0.9rem", margin: 0, lineHeight: "1.6" }}>
                {fb.comment}
              </p>

              {/* Author reply — shown if exists */}
              {fb.reply && (
                <div style={authorReplyStyle}>
                  <p style={authorReplyLabelStyle}>✍️ Author's Reply</p>
                  <p style={authorReplyTextStyle}>{fb.reply}</p>
                </div>
              )}

            </div>
          ))
        )}
      </div>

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
  color: "#a89ec9",
  fontSize: "1rem",
};

const backButtonStyle = {
  background: "transparent",
  color: "#a89ec9",
  border: "1px solid rgba(255,255,255,0.1)",
  padding: "8px 18px",
  borderRadius: "20px",
  fontSize: "0.9rem",
  fontFamily: "'Lato', sans-serif",
  cursor: "pointer",
  marginBottom: "20px",
  transition: "border-color 0.3s",
};

const headerStyle = {
  background: "linear-gradient(145deg, #1a1840, #151330)",
  borderRadius: "20px",
  padding: "32px",
  boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
  marginBottom: "24px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  gap: "24px",
  border: "1px solid rgba(255,107,157,0.15)",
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

const titleStyle = {
  fontFamily: "'Merriweather', serif",
  fontSize: "1.8rem",
  margin: "16px 0 10px",
  background: "linear-gradient(90deg, #ff6b9d, #ff8c69)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

const descStyle = {
  color: "#a89ec9",
  fontSize: "0.95rem",
  lineHeight: "1.7",
};

const purchaseBoxStyle = {
  textAlign: "center",
  minWidth: "160px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "10px",
};

const priceTagStyle = {
  background: "rgba(255,140,105,0.1)",
  border: "1px solid rgba(255,140,105,0.3)",
  borderRadius: "12px",
  padding: "10px 20px",
};

const priceStyle = {
  color: "#ff8c69",
  fontWeight: "bold",
  fontSize: "1.4rem",
};

const buttonStyle = {
  background: "linear-gradient(135deg, #ff6b9d, #9b59b6)",
  color: "#ffffff",
  padding: "11px 22px",
  borderRadius: "20px",
  border: "none",
  fontSize: "0.95rem",
  fontFamily: "'Lato', sans-serif",
  cursor: "pointer",
  transition: "opacity 0.3s",
  fontWeight: "bold",
  whiteSpace: "nowrap",
};

const purchaseNoteStyle = {
  color: "#a89ec9",
  fontSize: "0.78rem",
  margin: "0",
};

const accessGrantedStyle = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "6px",
  background: "rgba(78,205,196,0.1)",
  border: "1px solid rgba(78,205,196,0.2)",
  borderRadius: "12px",
  padding: "16px 20px",
};

const contentStyle = {
  background: "linear-gradient(145deg, #1a1840, #151330)",
  borderRadius: "20px",
  overflow: "hidden",
  boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
  border: "1px solid rgba(255,107,157,0.1)",
};

const readingHeaderStyle = {
  padding: "16px 32px",
  borderBottom: "1px solid rgba(255,107,157,0.1)",
  background: "rgba(255,107,157,0.05)",
  display: "flex",
  alignItems: "center",
  gap: "12px",
};

const readingLabelStyle = {
  color: "#ff6b9d",
  fontSize: "0.85rem",
  fontWeight: "bold",
  fontFamily: "'Lato', sans-serif",
};

const readingTitleStyle = {
  color: "#a89ec9",
  fontSize: "0.85rem",
  fontFamily: "'Lato', sans-serif",
};

const contentTextStyle = {
  padding: "32px",
  color: "#e0d9ff",
  fontSize: "1rem",
  lineHeight: "2",
  fontFamily: "'Lato', sans-serif",
  whiteSpace: "pre-wrap",
};

const lockedStyle = {
  background: "linear-gradient(145deg, #1a1840, #151330)",
  borderRadius: "20px",
  padding: "60px 32px",
  boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
  textAlign: "center",
  border: "1px solid rgba(255,107,157,0.1)",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "12px",
};

const lockIconStyle = {
  fontSize: "3rem",
  width: "90px",
  height: "90px",
  background: "linear-gradient(135deg, rgba(255,107,157,0.15), rgba(155,89,182,0.15))",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: "8px",
};

const lockedTitleStyle = {
  color: "#ffffff",
  fontFamily: "'Merriweather', serif",
  fontSize: "1.4rem",
  margin: "0",
};

const feedbackSectionStyle = {
  marginTop: "32px",
  background: "linear-gradient(145deg, #1a1840, #151330)",
  borderRadius: "20px",
  padding: "32px",
  boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
  border: "1px solid rgba(255,107,157,0.1)",
  display: "flex",
  flexDirection: "column",
  gap: "16px",
};

const feedbackTitleStyle = {
  fontFamily: "'Merriweather', serif",
  fontSize: "1.3rem",
  margin: "0 0 8px 0",
  background: "linear-gradient(90deg, #ff6b9d, #ff8c69)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

const feedbackFormStyle = {
  background: "rgba(255,107,157,0.05)",
  border: "1px solid rgba(255,107,157,0.15)",
  borderRadius: "14px",
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
};

const feedbackFormLabelStyle = {
  color: "#ff6b9d",
  fontSize: "0.85rem",
  fontWeight: "600",
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  margin: 0,
};

const feedbackInputStyle = {
  padding: "12px 16px",
  borderRadius: "12px",
  border: "1px solid rgba(255,107,157,0.2)",
  fontSize: "0.95rem",
  fontFamily: "'Lato', sans-serif",
  color: "#ffffff",
  backgroundColor: "rgba(255,255,255,0.05)",
  outline: "none",
  resize: "vertical",
};

const feedbackButtonStyle = {
  background: "linear-gradient(135deg, #ff6b9d, #9b59b6)",
  color: "#ffffff",
  padding: "10px 24px",
  borderRadius: "20px",
  border: "none",
  fontSize: "0.95rem",
  fontFamily: "'Lato', sans-serif",
  cursor: "pointer",
  fontWeight: "bold",
  alignSelf: "flex-end",
};

const feedbackCardStyle = {
  background: "rgba(255,255,255,0.03)",
  border: "1px solid rgba(255,107,157,0.1)",
  borderRadius: "12px",
  padding: "16px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
};

const authorReplyStyle = {
  marginTop: "4px",
  background: "rgba(78,205,196,0.05)",
  border: "1px solid rgba(78,205,196,0.15)",
  borderRadius: "10px",
  padding: "12px 16px",
};

const authorReplyLabelStyle = {
  color: "#4ecdc4",
  fontSize: "0.8rem",
  fontWeight: "600",
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  margin: "0 0 6px 0",
};

const authorReplyTextStyle = {
  color: "#e0d9ff",
  fontSize: "0.9rem",
  margin: 0,
  lineHeight: "1.6",
};