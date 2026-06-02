import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { verifyOtp, resendOtp } from "../../api/authApi";
import toast from "react-hot-toast";

export default function VerifyOtp() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || "";
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await verifyOtp({ email, code });
      toast.success("Email verified! Please login.");
      navigate("/login");
    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid OTP.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    try {
      await resendOtp(email);
      toast.success("OTP resent to your email!");
    } catch (err) {
      toast.error("Failed to resend OTP.");
    }
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={titleStyle}>Verify Email</h2>
        <p style={subtitleStyle}>
          Enter the OTP sent to <strong>{email}</strong>
        </p>

        <form onSubmit={handleSubmit} style={formStyle}>
          <input
            type="text"
            placeholder="Enter 6-digit OTP"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
            maxLength={6}
            style={inputStyle}
          />

          <button type="submit" disabled={loading} style={buttonStyle}>
            {loading ? "Verifying..." : "Verify OTP"}
          </button>
        </form>

        <p style={footerStyle}>
          Didn't receive OTP?{" "}
          <span onClick={handleResend} style={linkStyle}>
            Resend OTP
          </span>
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
  fontSize: "1.2rem",
  fontFamily: "'Lato', sans-serif",
  color: "#2D3748",
  backgroundColor: "#F7FAFC",
  textAlign: "center",
  letterSpacing: "8px",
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
  cursor: "pointer",
};