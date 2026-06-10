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

        {/* Header */}
        <div style={headerStyle}>
          <div style={headerIconStyle}>📝</div>
          <div>
            <h2 style={titleStyle}>Create New Story</h2>
            <p style={subtitleStyle}>Write your story and save it as a draft</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={formStyle}>

          {/* Title */}
          <div style={fieldGroupStyle}>
            <label style={fieldLabelStyle}>Story Title</label>
            <input
              name="title"
              placeholder="Enter your story title..."
              value={form.title}
              onChange={handleChange}
              required
              style={inputStyle}
              onFocus={e => e.target.style.borderColor = "#ff6b9d"}
              onBlur={e => e.target.style.borderColor = "rgba(255,107,157,0.2)"}
            />
          </div>

          {/* Description */}
          <div style={fieldGroupStyle}>
            <label style={fieldLabelStyle}>Short Description</label>
            <textarea
              name="description"
              placeholder="Write a short description to attract readers..."
              value={form.description}
              onChange={handleChange}
              rows={3}
              style={inputStyle}
              onFocus={e => e.target.style.borderColor = "#ff6b9d"}
              onBlur={e => e.target.style.borderColor = "rgba(255,107,157,0.2)"}
            />
          </div>

          {/* Content */}
          <div style={fieldGroupStyle}>
            <label style={fieldLabelStyle}>Full Story Content</label>
            <textarea
              name="content"
              placeholder="Write your full story here..."
              value={form.content}
              onChange={handleChange}
              required
              rows={12}
              style={{ ...inputStyle, resize: "vertical" }}
              onFocus={e => e.target.style.borderColor = "#ff6b9d"}
              onBlur={e => e.target.style.borderColor = "rgba(255,107,157,0.2)"}
            />
          </div>

          {/* Premium Toggle */}
          <div style={premiumRowStyle}>
            <div style={premiumInfoStyle}>
              <span style={{ fontSize: "1.2rem" }}>⭐</span>
              <div>
                <p style={premiumTitleStyle}>Premium Story</p>
                <p style={premiumDescStyle}>Readers will need to purchase to read</p>
              </div>
            </div>
            <div
              onClick={() => setForm({ ...form, premium: !form.premium })}
              style={{
                ...toggleStyle,
                background: form.premium
                  ? "linear-gradient(135deg, #ff6b9d, #9b59b6)"
                  : "rgba(255,255,255,0.1)",
              }}
            >
              <div style={{
                ...toggleKnobStyle,
                transform: form.premium ? "translateX(24px)" : "translateX(0)",
              }} />
            </div>
          </div>

          {/* Price */}
          {form.premium && (
            <div style={fieldGroupStyle}>
              <label style={fieldLabelStyle}>Price (LKR)</label>
              <input
                name="price"
                type="number"
                placeholder="Set price in LKR"
                value={form.price}
                onChange={handleChange}
                min={0}
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = "#ff6b9d"}
                onBlur={e => e.target.style.borderColor = "rgba(255,107,157,0.2)"}
              />
            </div>
          )}

          {/* Buttons */}
          <div style={buttonRowStyle}>
            <button
              type="button"
              onClick={() => navigate("/my-stories")}
              style={cancelButtonStyle}
              onMouseEnter={e => e.currentTarget.style.borderColor = "#ff6b9d"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              style={buttonStyle}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >
              {loading ? "Saving..." : "💾 Save as Draft"}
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
  background: "linear-gradient(145deg, #1a1840, #151330)",
  borderRadius: "24px",
  padding: "40px",
  boxShadow: "0 8px 40px rgba(0,0,0,0.4)",
  border: "1px solid rgba(255,107,157,0.15)",
};

const headerStyle = {
  display: "flex",
  alignItems: "center",
  gap: "16px",
  marginBottom: "32px",
  paddingBottom: "24px",
  borderBottom: "1px solid rgba(255,107,157,0.1)",
};

const headerIconStyle = {
  fontSize: "2.5rem",
  width: "60px",
  height: "60px",
  background: "linear-gradient(135deg, rgba(255,107,157,0.2), rgba(155,89,182,0.2))",
  borderRadius: "16px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
};

const titleStyle = {
  fontFamily: "'Merriweather', serif",
  fontSize: "1.8rem",
  marginBottom: "6px",
  background: "linear-gradient(90deg, #ff6b9d, #ff8c69)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

const subtitleStyle = {
  color: "#a89ec9",
  fontSize: "0.95rem",
  margin: "0",
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
};

const fieldGroupStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "8px",
};

const fieldLabelStyle = {
  color: "#ff6b9d",
  fontSize: "0.85rem",
  fontFamily: "'Lato', sans-serif",
  fontWeight: "600",
  letterSpacing: "0.5px",
  textTransform: "uppercase",
};

const inputStyle = {
  padding: "12px 16px",
  borderRadius: "12px",
  border: "1px solid rgba(255,107,157,0.2)",
  fontSize: "0.95rem",
  fontFamily: "'Lato', sans-serif",
  color: "#ffffff",
  backgroundColor: "rgba(255,255,255,0.05)",
  outline: "none",
  width: "100%",
  boxSizing: "border-box",
  transition: "border-color 0.3s",
};

const premiumRowStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  background: "rgba(255,107,157,0.05)",
  border: "1px solid rgba(255,107,157,0.15)",
  borderRadius: "14px",
  padding: "16px 20px",
};

const premiumInfoStyle = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
};

const premiumTitleStyle = {
  color: "#ffffff",
  fontFamily: "'Lato', sans-serif",
  fontSize: "0.95rem",
  fontWeight: "bold",
  margin: "0 0 4px 0",
};

const premiumDescStyle = {
  color: "#a89ec9",
  fontSize: "0.82rem",
  margin: "0",
};

const toggleStyle = {
  width: "52px",
  height: "28px",
  borderRadius: "20px",
  padding: "4px",
  cursor: "pointer",
  transition: "background 0.3s",
  flexShrink: 0,
  display: "flex",
  alignItems: "center",
};

const toggleKnobStyle = {
  width: "20px",
  height: "20px",
  borderRadius: "50%",
  backgroundColor: "#ffffff",
  transition: "transform 0.3s",
  boxShadow: "0 2px 4px rgba(0,0,0,0.3)",
};

const buttonRowStyle = {
  display: "flex",
  gap: "12px",
  justifyContent: "flex-end",
  marginTop: "8px",
};

const buttonStyle = {
  background: "linear-gradient(135deg, #ff6b9d, #9b59b6)",
  color: "#ffffff",
  padding: "12px 28px",
  borderRadius: "20px",
  border: "none",
  fontSize: "1rem",
  fontFamily: "'Lato', sans-serif",
  cursor: "pointer",
  transition: "opacity 0.3s",
  fontWeight: "bold",
};

const cancelButtonStyle = {
  background: "transparent",
  color: "#a89ec9",
  padding: "12px 28px",
  borderRadius: "20px",
  border: "1px solid rgba(255,255,255,0.1)",
  fontSize: "1rem",
  fontFamily: "'Lato', sans-serif",
  cursor: "pointer",
  transition: "border-color 0.3s",
};