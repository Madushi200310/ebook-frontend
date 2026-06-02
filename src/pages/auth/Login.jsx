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
      <div style={cardStyle}>
        <h2 style={titleStyle}>Welcome Back</h2>
        <p style={subtitleStyle}>Login to your account</p>

        <form onSubmit={handleSubmit} style={formStyle}>
          <input
            name="email"
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <button type="submit" disabled={loading} style={buttonStyle}>
            {loading ? "Logging in..." : "Login"}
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
  backgroundColor: "#F5F2ED",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "20px",
};
const cardStyle = {
  backgroundColor: "#FFFFFF",
  padding: "40px",
  borderRadius: "16px",
  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
  width: "100%",
  maxWidth: "420px",
};
const titleStyle = {
  color: "#2D3748",
  fontFamily: "'Merriweather', serif",
  fontSize: "1.8rem",
  marginBottom: "8px",
  textAlign: "center",
};
const subtitleStyle = {
  color: "#718096",
  textAlign: "center",
  marginBottom: "24px",
  fontSize: "0.95rem",
};
const formStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "14px",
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
};
const buttonStyle = {
  backgroundColor: "#4A7C7E",
  color: "#FFFFFF",
  padding: "12px",
  borderRadius: "8px",
  border: "none",
  fontSize: "1rem",
  fontFamily: "'Lato', sans-serif",
  cursor: "pointer",
  marginTop: "8px",
};
const footerStyle = {
  textAlign: "center",
  marginTop: "20px",
  color: "#718096",
  fontSize: "0.9rem",
};
const linkStyle = {
  color: "#4A7C7E",
  textDecoration: "none",
  fontWeight: "bold",
};