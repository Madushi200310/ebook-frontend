import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../../api/authApi";
import toast from "react-hot-toast";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "READER",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(form);
      toast.success("Registration successful! Please login.");
      navigate("/login");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={containerStyle}>
      {/* Background blobs */}
      <div style={blobTopLeft} />
      <div style={blobBottomRight} />

      <div style={cardStyle}>
        {/* Logo */}
        <div style={logoStyle}>📚</div>

        <h2 style={titleStyle}>Create Account</h2>
        <p style={subtitleStyle}>Join the E-Book Platform</p>

        {/* Role Toggle */}
        <div style={roleToggleContainer}>
          <button
            type="button"
            onClick={() => setForm({ ...form, role: "READER" })}
            style={form.role === "READER" ? roleButtonActive : roleButtonInactive}
          >
            📖 Reader
          </button>
          <button
            type="button"
            onClick={() => setForm({ ...form, role: "AUTHOR" })}
            style={form.role === "AUTHOR" ? roleButtonActive : roleButtonInactive}
          >
            ✍️ Author
          </button>
        </div>

        <form onSubmit={handleSubmit} style={formStyle}>
          <div style={inputWrapperStyle}>
            <span style={inputIconStyle}>👤</span>
            <input
              name="fullName"
              placeholder="Full Name"
              value={form.fullName}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>

          <div style={inputWrapperStyle}>
            <span style={inputIconStyle}>✉️</span>
            <input
              name="email"
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>

          <div style={inputWrapperStyle}>
            <span style={inputIconStyle}>🔒</span>
            <input
              name="password"
              type="password"
              placeholder="Password (min 6 characters)"
              value={form.password}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={buttonStyle}
            onMouseEnter={e => e.currentTarget.style.opacity = "0.88"}
            onMouseLeave={e => e.currentTarget.style.opacity = "1"}
          >
            {loading ? "Registering..." : "Create Account →"}
          </button>
        </form>

        <p style={footerStyle}>
          Already have an account?{" "}
          <Link to="/login" style={linkStyle}>Login here</Link>
        </p>
      </div>
    </div>
  );
}

const containerStyle = {
  minHeight: "100vh",
  background: "linear-gradient(135deg, #0f0e2a 0%, #1a1840 100%)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "20px",
  position: "relative",
  overflow: "hidden",
};

const blobTopLeft = {
  position: "absolute",
  top: "-80px",
  left: "-80px",
  width: "300px",
  height: "300px",
  borderRadius: "50%",
  background: "radial-gradient(circle, rgba(155,89,182,0.2), transparent 70%)",
  pointerEvents: "none",
};

const blobBottomRight = {
  position: "absolute",
  bottom: "-80px",
  right: "-80px",
  width: "300px",
  height: "300px",
  borderRadius: "50%",
  background: "radial-gradient(circle, rgba(255,140,105,0.15), transparent 70%)",
  pointerEvents: "none",
};

const cardStyle = {
  background: "linear-gradient(145deg, #1a1840, #151330)",
  padding: "44px 40px",
  borderRadius: "24px",
  boxShadow: "0 8px 40px rgba(0,0,0,0.4)",
  width: "100%",
  maxWidth: "420px",
  border: "1px solid rgba(155,89,182,0.2)",
  position: "relative",
  zIndex: 1,
};

const logoStyle = {
  fontSize: "2.5rem",
  textAlign: "center",
  marginBottom: "16px",
};

const titleStyle = {
  fontFamily: "'Merriweather', serif",
  fontSize: "1.8rem",
  marginBottom: "8px",
  textAlign: "center",
  background: "linear-gradient(90deg, #ff6b9d, #9b59b6)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

const subtitleStyle = {
  color: "#a89ec9",
  textAlign: "center",
  marginBottom: "24px",
  fontSize: "0.95rem",
};

const roleToggleContainer = {
  display: "flex",
  gap: "10px",
  marginBottom: "20px",
  background: "rgba(255,255,255,0.05)",
  padding: "6px",
  borderRadius: "14px",
};

const roleButtonActive = {
  flex: 1,
  padding: "10px",
  borderRadius: "10px",
  border: "none",
  background: "linear-gradient(135deg, #ff6b9d, #9b59b6)",
  color: "#ffffff",
  fontFamily: "'Lato', sans-serif",
  fontSize: "0.9rem",
  fontWeight: "bold",
  cursor: "pointer",
  transition: "all 0.3s",
};

const roleButtonInactive = {
  flex: 1,
  padding: "10px",
  borderRadius: "10px",
  border: "none",
  background: "transparent",
  color: "#a89ec9",
  fontFamily: "'Lato', sans-serif",
  fontSize: "0.9rem",
  cursor: "pointer",
  transition: "all 0.3s",
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "14px",
};

const inputWrapperStyle = {
  display: "flex",
  alignItems: "center",
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(155,89,182,0.2)",
  borderRadius: "12px",
  padding: "4px 12px",
};

const inputIconStyle = {
  fontSize: "1rem",
  marginRight: "8px",
};

const inputStyle = {
  flex: 1,
  padding: "10px 4px",
  border: "none",
  background: "transparent",
  fontSize: "0.95rem",
  fontFamily: "'Lato', sans-serif",
  color: "#ffffff",
  outline: "none",
};

const buttonStyle = {
  background: "linear-gradient(135deg, #ff6b9d, #9b59b6)",
  color: "#ffffff",
  padding: "13px",
  borderRadius: "12px",
  border: "none",
  fontSize: "1rem",
  fontFamily: "'Lato', sans-serif",
  cursor: "pointer",
  marginTop: "8px",
  transition: "opacity 0.3s",
  fontWeight: "bold",
  letterSpacing: "0.5px",
};

const footerStyle = {
  textAlign: "center",
  marginTop: "24px",
  color: "#a89ec9",
  fontSize: "0.9rem",
};

const linkStyle = {
  color: "#ff6b9d",
  textDecoration: "none",
  fontWeight: "bold",
};