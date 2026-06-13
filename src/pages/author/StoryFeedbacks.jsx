import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getFeedbackForMyStory, replyToFeedback } from "../../api/feedbackApi";
import toast from "react-hot-toast";

export default function StoryFeedbacks() {
  const { storyId } = useParams();
  const navigate = useNavigate();
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [replyText, setReplyText] = useState({});
  const [submitting, setSubmitting] = useState(null);

  useEffect(() => {
    getFeedbackForMyStory(storyId)
      .then((res) => setFeedbacks(res.data.data || []))
      .catch(() => toast.error("Failed to load feedbacks."))
      .finally(() => setLoading(false));
  }, [storyId]);

  const handleReply = async (feedbackId) => {
    const reply = replyText[feedbackId]?.trim();
    if (!reply) {
      toast.error("Please write a reply.");
      return;
    }
    setSubmitting(feedbackId);
    try {
      await replyToFeedback(feedbackId, reply);
      toast.success("Reply submitted!");
      const res = await getFeedbackForMyStory(storyId);
      setFeedbacks(res.data.data || []);
      setReplyText({ ...replyText, [feedbackId]: "" });
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to submit reply.");
    } finally {
      setSubmitting(null);
    }
  };

  return (
    <div style={containerStyle}>

      <button
        onClick={() => navigate("/my-stories")}
        style={backButtonStyle}
        onMouseEnter={e => e.currentTarget.style.borderColor = "#ff6b9d"}
        onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"}
      >
        ← Back to My Stories
      </button>

      <div style={headerStyle}>
        <h1 style={titleStyle}>💬 Reader Feedbacks</h1>
        <p style={subtitleStyle}>View and reply to reader feedback for this story</p>
      </div>

      {loading ? (
        <p style={loadingStyle}>✨ Loading feedbacks...</p>
      ) : feedbacks.length === 0 ? (
        <div style={emptyStyle}>
          <p style={{ fontSize: "3rem" }}>💬</p>
          <p style={{ color: "#a89ec9" }}>No feedbacks yet for this story.</p>
        </div>
      ) : (
        <div style={listStyle}>
          {feedbacks.map((fb) => (
            <div key={fb.id} style={cardStyle}>

              {/* Reader info and rating */}
              <div style={cardHeaderStyle}>
                <div style={readerInfoStyle}>
                  <div style={avatarStyle}>
                    {fb.reader.fullName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p style={readerNameStyle}>{fb.reader.fullName}</p>
                    <p style={readerEmailStyle}>{fb.reader.email}</p>
                  </div>
                </div>
                <span style={ratingStyle}>{"⭐".repeat(fb.rating)}</span>
              </div>

              {/* Comment */}
              <div style={commentBoxStyle}>
                <p style={commentLabelStyle}>Comment</p>
                <p style={commentTextStyle}>{fb.comment}</p>
              </div>

              {/* Author reply or reply form */}
              {fb.reply ? (
                <div style={replyBoxStyle}>
                  <p style={replyLabelStyle}>✍️ Your Reply</p>
                  <p style={replyTextStyle}>{fb.reply}</p>
                </div>
              ) : (
                <div style={replyFormStyle}>
                  <p style={replyLabelStyle}>✍️ Write a Reply</p>
                  <textarea
                    placeholder="Write your reply to this reader..."
                    value={replyText[fb.id] || ""}
                    onChange={(e) =>
                      setReplyText({ ...replyText, [fb.id]: e.target.value })
                    }
                    rows={3}
                    style={replyInputStyle}
                  />
                  <button
                    onClick={() => handleReply(fb.id)}
                    disabled={submitting === fb.id}
                    style={replyButtonStyle}
                    onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
                    onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                  >
                    {submitting === fb.id ? "Submitting..." : "Send Reply"}
                  </button>
                </div>
              )}

            </div>
          ))}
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

const backButtonStyle = {
  background: "transparent",
  color: "#a89ec9",
  border: "1px solid rgba(255,255,255,0.1)",
  padding: "8px 18px",
  borderRadius: "20px",
  fontSize: "0.9rem",
  fontFamily: "'Lato', sans-serif",
  cursor: "pointer",
  marginBottom: "24px",
  transition: "border-color 0.3s",
};

const headerStyle = {
  marginBottom: "32px",
  padding: "32px",
  background: "linear-gradient(135deg, rgba(255,107,157,0.1), rgba(155,89,182,0.1))",
  borderRadius: "20px",
  border: "1px solid rgba(255,107,157,0.15)",
};

const titleStyle = {
  fontFamily: "'Merriweather', serif",
  fontSize: "2rem",
  marginBottom: "8px",
  background: "linear-gradient(90deg, #ff6b9d, #ff8c69)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

const subtitleStyle = {
  color: "#a89ec9",
  fontSize: "1rem",
  margin: "0",
};

const loadingStyle = {
  color: "#a89ec9",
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

const listStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
};

const cardStyle = {
  background: "linear-gradient(145deg, #1a1840, #151330)",
  borderRadius: "20px",
  padding: "24px",
  boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
  border: "1px solid rgba(255,107,157,0.1)",
  display: "flex",
  flexDirection: "column",
  gap: "16px",
};

const cardHeaderStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const readerInfoStyle = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
};

const avatarStyle = {
  width: "42px",
  height: "42px",
  borderRadius: "50%",
  background: "linear-gradient(135deg, #ff6b9d, #9b59b6)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "1rem",
  fontWeight: "bold",
  color: "#ffffff",
  flexShrink: 0,
};

const readerNameStyle = {
  color: "#ffffff",
  fontWeight: "bold",
  fontSize: "0.95rem",
  margin: "0 0 2px 0",
  fontFamily: "'Lato', sans-serif",
};

const readerEmailStyle = {
  color: "#a89ec9",
  fontSize: "0.8rem",
  margin: "0",
  fontFamily: "'Lato', sans-serif",
};

const ratingStyle = {
  fontSize: "1rem",
};

const commentBoxStyle = {
  background: "rgba(255,255,255,0.03)",
  borderRadius: "12px",
  padding: "16px",
  border: "1px solid rgba(255,255,255,0.05)",
};

const commentLabelStyle = {
  color: "#ff6b9d",
  fontSize: "0.8rem",
  fontWeight: "600",
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  margin: "0 0 8px 0",
};

const commentTextStyle = {
  color: "#e0d9ff",
  fontSize: "0.95rem",
  lineHeight: "1.7",
  margin: "0",
};

const replyBoxStyle = {
  background: "rgba(78,205,196,0.05)",
  borderRadius: "12px",
  padding: "16px",
  border: "1px solid rgba(78,205,196,0.15)",
};

const replyFormStyle = {
  background: "rgba(255,107,157,0.05)",
  borderRadius: "12px",
  padding: "16px",
  border: "1px solid rgba(255,107,157,0.15)",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
};

const replyLabelStyle = {
  color: "#4ecdc4",
  fontSize: "0.8rem",
  fontWeight: "600",
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  margin: "0",
};

const replyTextStyle = {
  color: "#e0d9ff",
  fontSize: "0.95rem",
  lineHeight: "1.7",
  margin: "0",
};

const replyInputStyle = {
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

const replyButtonStyle = {
  background: "linear-gradient(135deg, #4ecdc4, #9b59b6)",
  color: "#ffffff",
  padding: "10px 24px",
  borderRadius: "20px",
  border: "none",
  fontSize: "0.95rem",
  fontFamily: "'Lato', sans-serif",
  cursor: "pointer",
  fontWeight: "bold",
  alignSelf: "flex-end",
  transition: "opacity 0.3s",
};