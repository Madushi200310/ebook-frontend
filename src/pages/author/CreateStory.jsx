import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createStory } from "../../api/storyApi";
import toast from "react-hot-toast";

export default function CreateStory() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    content: "",
    premium: false,
    price: 0,
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const value =
      e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm({ ...form, [e.target.name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createStory(form);
      toast.success("Story created as draft!");
      navigate("/my-stories");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create story.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={titleStyle}>Create New Story</h2>
        <p style={subtitleStyle}>Write your story and save it as a draft</p>

        <form onSubmit={handleSubmit} style={formStyle}>
          <input
            name="title"
            placeholder="Story Title"
            value={form.title}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <textarea
            name="description"
            placeholder="Short description of your story"
            value={form.description}
            onChange={handleChange}
            rows={3}
            style={inputStyle}
          />

          <textarea
            name="content"
            placeholder="Write your full story here..."
            value={form.content}
            onChange={handleChange}
            required
            rows={12}
            style={{ ...inputStyle, resize: "vertical" }}
          />

          <div style={checkboxRowStyle}>
            <input
              type="checkbox"
              name="premium"
              id="premium"
              checked={form.premium}
              onChange={handleChange}
              style={{ width: "18px", height: "18px", cursor: "pointer" }}
            />
            <label htmlFor="premium" style={labelStyle}>
              Mark as Premium Story
            </label>
          </div>

          {form.premium && (
            <input
              name="price"
              type="number"
              placeholder="Set price (LKR)"
              value={form.price}
              onChange={handleChange}
              min={0}
              style={inputStyle}
            />
          )}

          <div style={buttonRowStyle}>
            <button
              type="button"
              onClick={() => navigate("/my-stories")}
              style={cancelButtonStyle}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              style={buttonStyle}
            >
              {loading ? "Saving..." : "Save as Draft"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const containerStyle = {
  maxWidth: "800px",
  margin: "0 auto",
  padding: "40px 20px",
};
const cardStyle = {
  backgroundColor: "#FFFFFF",
  borderRadius: "16px",
  padding: "40px",
  boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
};
const titleStyle = {
  color: "#2D3748",
  fontFamily: "'Merriweather', serif",
  fontSize: "1.8rem",
  marginBottom: "8px",
};
const subtitleStyle = {
  color: "#718096",
  marginBottom: "28px",
  fontSize: "0.95rem",
};
const formStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "16px",
};
const inputStyle = {
  padding: "12px 16px",
  borderRadius: "8px",
  border: "1px solid #E2E8F0",
  fontSize: "0.95rem",
  fontFamily: "'Lato', sans-serif",
  color: "#2D3748",
  backgroundColor: "#F7FAFC",
  outline: "none",
  width: "100%",
  boxSizing: "border-box",
};
const checkboxRowStyle = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
};
const labelStyle = {
  color: "#2D3748",
  fontSize: "0.95rem",
  cursor: "pointer",
};
const buttonRowStyle = {
  display: "flex",
  gap: "12px",
  justifyContent: "flex-end",
  marginTop: "8px",
};
const buttonStyle = {
  backgroundColor: "#4A7C7E",
  color: "#FFFFFF",
  padding: "12px 28px",
  borderRadius: "8px",
  border: "none",
  fontSize: "1rem",
  fontFamily: "'Lato', sans-serif",
  cursor: "pointer",
};
const cancelButtonStyle = {
  backgroundColor: "#EDF2F7",
  color: "#718096",
  padding: "12px 28px",
  borderRadius: "8px",
  border: "none",
  fontSize: "1rem",
  fontFamily: "'Lato', sans-serif",
  cursor: "pointer",
};