import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyStories, deleteStory, publishStory } from "../../api/storyApi";
import toast from "react-hot-toast";

export default function MyStories() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchStories();
  }, []);

  const fetchStories = () => {
    getMyStories()
      .then((res) => setStories(res.data.data))
      .catch(() => toast.error("Failed to load stories."))
      .finally(() => setLoading(false));
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this story?")) return;
    try {
      await deleteStory(id);
      toast.success("Story deleted.");
      fetchStories();
    } catch (err) {
      toast.error("Failed to delete story.");
    }
  };

  const handlePublish = async (id) => {
    try {
      await publishStory(id);
      toast.success("Story published successfully!");
      fetchStories();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to publish.");
    }
  };

  return (
    <div style={containerStyle}>
      <div style={headerRowStyle}>
        <div>
          <h1 style={titleStyle}>My Stories</h1>
          <p style={subtitleStyle}>Manage all your stories</p>
        </div>
        <button
          onClick={() => navigate("/create-story")}
          style={newButtonStyle}
          onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
          onMouseLeave={e => e.currentTarget.style.opacity = "1"}
        >
          + New Story
        </button>
      </div>

      {loading ? (
        <p style={loadingStyle}>✨ Loading...</p>
      ) : stories.length === 0 ? (
        <div style={emptyStyle}>
          <p style={{ fontSize: "3rem" }}>✍️</p>
          <p style={{ color: "#a89ec9" }}>You have not written any stories yet.</p>
          <button
            onClick={() => navigate("/create-story")}
            style={newButtonStyle}
          >
            Create Your First Story
          </button>
        </div>
      ) : (
        <div style={tableContainerStyle}>
          <table style={tableStyle}>
            <thead>
              <tr style={theadStyle}>
                <th style={thStyle}>Title</th>
                <th style={thStyle}>Type</th>
                <th style={thStyle}>Price</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {stories.map((story) => (
                <tr
                  key={story.id}
                  style={trStyle}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = "rgba(255,107,157,0.05)"}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = "transparent"}
                >
                  <td style={tdStyle}>
                    <strong style={{ color: "#ffffff" }}>{story.title}</strong>
                    <p style={{ color: "#a89ec9", fontSize: "0.85rem", margin: "4px 0 0" }}>
                      {story.description?.substring(0, 60)}...
                    </p>
                  </td>
                  <td style={tdStyle}>
                    <span style={story.premium ? premiumBadge : freeBadge}>
                      {story.premium ? "⭐ Premium" : "✅ Free"}
                    </span>
                  </td>
                  <td style={{ ...tdStyle, color: "#ff8c69", fontWeight: "bold" }}>
                    {story.premium ? `LKR ${story.price}` : "-"}
                  </td>
                  <td style={tdStyle}>
                    <span style={story.status === "PUBLISHED" ? publishedBadge : draftBadge}>
                      {story.status}
                    </span>
                  </td>
                  <td style={tdStyle}>
                    <div style={actionRowStyle}>
                      {story.status === "DRAFT" && (
                        <button
                          onClick={() => handlePublish(story.id)}
                          style={publishButtonStyle}
                          onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
                          onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                        >
                          🚀 Publish
                        </button>
                      )}
                      <button
                        onClick={() => navigate(`/story-feedbacks/${story.id}`)}
                        style={feedbackButtonStyle}
                        onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
                        onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                      >
                        💬 Feedback
                      </button>
                      <button
                        onClick={() => handleDelete(story.id)}
                        style={deleteButtonStyle}
                        onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
                        onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                      >
                        🗑 Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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

const headerRowStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  marginBottom: "32px",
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

const tableContainerStyle = {
  background: "linear-gradient(145deg, #1a1840, #151330)",
  borderRadius: "20px",
  boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
  overflow: "hidden",
  border: "1px solid rgba(255,107,157,0.1)",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
};

const theadStyle = {
  background: "rgba(255,107,157,0.08)",
  borderBottom: "1px solid rgba(255,107,157,0.15)",
};

const thStyle = {
  padding: "16px 20px",
  textAlign: "left",
  color: "#ff6b9d",
  fontSize: "0.85rem",
  fontWeight: "600",
  fontFamily: "'Lato', sans-serif",
  letterSpacing: "0.5px",
  textTransform: "uppercase",
};

const trStyle = {
  borderBottom: "1px solid rgba(255,255,255,0.05)",
  transition: "background-color 0.2s",
};

const tdStyle = {
  padding: "16px 20px",
  fontSize: "0.9rem",
  fontFamily: "'Lato', sans-serif",
  verticalAlign: "top",
  color: "#ffffff",
};

const actionRowStyle = {
  display: "flex",
  gap: "8px",
  flexWrap: "wrap",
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

const publishedBadge = {
  background: "linear-gradient(135deg, #4ecdc4, #2ecc71)",
  color: "#ffffff",
  padding: "4px 12px",
  borderRadius: "20px",
  fontSize: "0.75rem",
  fontWeight: "bold",
};

const draftBadge = {
  background: "rgba(255,255,255,0.1)",
  color: "#a89ec9",
  padding: "4px 12px",
  borderRadius: "20px",
  fontSize: "0.75rem",
  fontWeight: "bold",
};

const newButtonStyle = {
  background: "linear-gradient(135deg, #ff6b9d, #9b59b6)",
  color: "#ffffff",
  padding: "10px 22px",
  borderRadius: "20px",
  border: "none",
  fontSize: "0.95rem",
  fontFamily: "'Lato', sans-serif",
  cursor: "pointer",
  transition: "opacity 0.3s",
  fontWeight: "bold",
};

const publishButtonStyle = {
  background: "linear-gradient(135deg, #4ecdc4, #2ecc71)",
  color: "#ffffff",
  padding: "6px 14px",
  borderRadius: "20px",
  border: "none",
  fontSize: "0.85rem",
  fontFamily: "'Lato', sans-serif",
  cursor: "pointer",
  transition: "opacity 0.3s",
};

const feedbackButtonStyle = {
  background: "rgba(78,205,196,0.15)",
  color: "#4ecdc4",
  padding: "6px 14px",
  borderRadius: "20px",
  border: "1px solid rgba(78,205,196,0.3)",
  fontSize: "0.85rem",
  fontFamily: "'Lato', sans-serif",
  cursor: "pointer",
  transition: "opacity 0.3s",
};

const deleteButtonStyle = {
  background: "rgba(255,107,107,0.15)",
  color: "#ff6b6b",
  padding: "6px 14px",
  borderRadius: "20px",
  border: "1px solid rgba(255,107,107,0.3)",
  fontSize: "0.85rem",
  fontFamily: "'Lato', sans-serif",
  cursor: "pointer",
  transition: "opacity 0.3s",
};