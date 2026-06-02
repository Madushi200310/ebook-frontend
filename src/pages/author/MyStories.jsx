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
        >
          + New Story
        </button>
      </div>

      {loading ? (
        <p style={loadingStyle}>Loading...</p>
      ) : stories.length === 0 ? (
        <div style={emptyStyle}>
          <p style={{ fontSize: "3rem" }}>✍️</p>
          <p style={{ color: "#718096" }}>
            You have not written any stories yet.
          </p>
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
                <tr key={story.id} style={trStyle}>
                  <td style={tdStyle}>
                    <strong style={{ color: "#2D3748" }}>{story.title}</strong>
                    <p style={{ color: "#718096", fontSize: "0.85rem", margin: "4px 0 0" }}>
                      {story.description?.substring(0, 60)}...
                    </p>
                  </td>
                  <td style={tdStyle}>
                    <span style={story.premium ? premiumBadge : freeBadge}>
                      {story.premium ? "Premium" : "Free"}
                    </span>
                  </td>
                  <td style={tdStyle}>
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
                        >
                          Publish
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(story.id)}
                        style={deleteButtonStyle}
                      >
                        Delete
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
  color: "#2D3748",
  fontFamily: "'Merriweather', serif",
  fontSize: "2rem",
  marginBottom: "8px",
};
const subtitleStyle = {
  color: "#718096",
  fontSize: "1rem",
  margin: "0",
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
const tableContainerStyle = {
  backgroundColor: "#FFFFFF",
  borderRadius: "16px",
  boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
  overflow: "hidden",
};
const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
};
const theadStyle = {
  backgroundColor: "#F7FAFC",
};
const thStyle = {
  padding: "14px 20px",
  textAlign: "left",
  color: "#718096",
  fontSize: "0.85rem",
  fontWeight: "600",
  fontFamily: "'Lato', sans-serif",
  borderBottom: "1px solid #E2E8F0",
};
const trStyle = {
  borderBottom: "1px solid #F0F4F8",
};
const tdStyle = {
  padding: "16px 20px",
  fontSize: "0.9rem",
  fontFamily: "'Lato', sans-serif",
  verticalAlign: "top",
};
const actionRowStyle = {
  display: "flex",
  gap: "8px",
};
const premiumBadge = {
  backgroundColor: "#FEF3E8",
  color: "#C4956A",
  padding: "4px 10px",
  borderRadius: "20px",
  fontSize: "0.75rem",
  fontWeight: "bold",
};
const freeBadge = {
  backgroundColor: "#E8F5EE",
  color: "#7B9E87",
  padding: "4px 10px",
  borderRadius: "20px",
  fontSize: "0.75rem",
  fontWeight: "bold",
};
const publishedBadge = {
  backgroundColor: "#E8F5EE",
  color: "#7B9E87",
  padding: "4px 10px",
  borderRadius: "20px",
  fontSize: "0.75rem",
  fontWeight: "bold",
};
const draftBadge = {
  backgroundColor: "#EDF2F7",
  color: "#718096",
  padding: "4px 10px",
  borderRadius: "20px",
  fontSize: "0.75rem",
  fontWeight: "bold",
};
const newButtonStyle = {
  backgroundColor: "#4A7C7E",
  color: "#FFFFFF",
  padding: "10px 20px",
  borderRadius: "8px",
  border: "none",
  fontSize: "0.95rem",
  fontFamily: "'Lato', sans-serif",
  cursor: "pointer",
};
const publishButtonStyle = {
  backgroundColor: "#7B9E87",
  color: "#FFFFFF",
  padding: "6px 14px",
  borderRadius: "6px",
  border: "none",
  fontSize: "0.85rem",
  fontFamily: "'Lato', sans-serif",
  cursor: "pointer",
};
const deleteButtonStyle = {
  backgroundColor: "#FED7D7",
  color: "#C53030",
  padding: "6px 14px",
  borderRadius: "6px",
  border: "none",
  fontSize: "0.85rem",
  fontFamily: "'Lato', sans-serif",
  cursor: "pointer",
};