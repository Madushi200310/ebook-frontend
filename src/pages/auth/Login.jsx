import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../../api/authApi";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";

export default function Login() {
  const navigate = useNavigate();
  const { loginUser } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await login(form);
      const { token, ...userData } = res.data.data;
      loginUser(userData, token);
      toast.success("Login successful!");
      if (userData.role === "AUTHOR") {
        navigate("/dashboard");
      } else {
        navigate("/");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={containerStyle}>
      {/* Background blobs */}
      <div style={blobTopRight} />
      <div style={blobBottomLeft} />

      <div style={cardStyle}>
        {/* Logo */}
        <div style={logoStyle}>📚</div>

        <h2 style={titleStyle}>Welcome Back</h2>
        <p style={subtitleStyle}>Login to your account</p>

        <form onSubmit={handleSubmit} style={formStyle}>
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
              placeholder="Password"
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
            {loading ? "Logging in..." : "Login →"}
          </button>
        </form>

        <p style={footerStyle}>
          Don't have an account?{" "}
          <Link to="/register" style={linkStyle}>Register here</Link>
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

const blobTopRight = {
  position: "absolute",
  top: "-80px",
  right: "-80px",
  width: "300px",
  height: "300px",
  borderRadius: "50%",
  background: "radial-gradient(circle, rgba(255,107,157,0.2), transparent 70%)",
  pointerEvents: "none",
};

const blobBottomLeft = {
  position: "absolute",
  bottom: "-80px",
  left: "-80px",
  width: "300px",
  height: "300px",
  borderRadius: "50%",
  background: "radial-gradient(circle, rgba(78,205,196,0.15), transparent 70%)",
  pointerEvents: "none",
};

const cardStyle = {
  background: "linear-gradient(145deg, #1a1840, #151330)",
  padding: "44px 40px",
  borderRadius: "24px",
  boxShadow: "0 8px 40px rgba(0,0,0,0.4)",
  width: "100%",
  maxWidth: "420px",
  border: "1px solid rgba(255,107,157,0.15)",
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
  background: "linear-gradient(90deg, #ff6b9d, #ff8c69)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

const subtitleStyle = {
  color: "#a89ec9",
  textAlign: "center",
  marginBottom: "28px",
  fontSize: "0.95rem",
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
  border: "1px solid rgba(255,107,157,0.2)",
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