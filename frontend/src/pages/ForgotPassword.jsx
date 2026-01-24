import React, { useState } from "react";
import { Link } from "react-router-dom";
import Alert from "../components/Alert";
import "../styling/ForgotPassword.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [alerts, setAlerts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [resetToken, setResetToken] = useState(null);

  const addAlert = (message, type = "info") => {
    const id = Date.now();
    setAlerts(prev => [...prev, { id, message, type }]);
    return id;
  };

  const removeAlert = (id) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setAlerts([]);

    try {
      const response = await fetch("http://localhost:8000/auth/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        addAlert("Password reset email sent! Please check your Gmail inbox.", "success");
        setResetToken(null); // Remove token display
      } else {
        addAlert(data.detail || "Failed to send reset instructions.", "error");
      }
    } catch (error) {
      console.error("Forgot password error:", error);
      addAlert("Network error. Please check your connection.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="forgot-password-page">
      {/* Alerts */}
      {alerts.map(alert => (
        <Alert
          key={alert.id}
          message={alert.message}
          type={alert.type}
          onClose={() => removeAlert(alert.id)}
        />
      ))}

      <div className="forgot-password-container">
        <div className="logo-section">
          <div className="logo-icon">
            <svg
              className="logo-svg"
              fill="none"
              viewBox="0 0 48 48"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M44 11.2727C44 14.0109 39.8386 16.3957 33.69 17.6364C39.8386 18.877 44 21.2618 44 24C44 26.7382 39.8386 29.123 33.69 30.3636C39.8386 31.6043 44 33.9891 44 36.7273C44 40.7439 35.0457 44 24 44C12.9543 44 4 40.7439 4 36.7273C4 33.9891 8.16144 31.6043 14.31 30.3636C8.16144 29.123 4 26.7382 4 24C4 21.2618 8.16144 18.877 14.31 17.6364C8.16144 16.3957 4 14.0109 4 11.2727C4 7.25611 12.9543 4 24 4C35.0457 4 44 7.25611 44 11.2727Z"
                fill="currentColor"
              ></path>
            </svg>
          </div>
          <h2 className="logo-text">SumItUp</h2>
        </div>

        <div className="card">
          <div className="card-header">
            <h3>Reset Your Password</h3>
            <p>Enter your email address and we'll send you instructions to reset your password.</p>
          </div>

          <form className="form" onSubmit={handleSubmit}>
            <label>
              Email Address
              <div className="input-wrapper">
                <span className="material-symbols-outlined icon">mail</span>
                <input
                  type="email"
                  placeholder="name@university.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </label>

            <button type="submit" className="submit-btn" disabled={isLoading}>
              {isLoading ? "Sending..." : "Send Reset Instructions"}
            </button>
          </form>

          <div className="card-footer">
            Remember your password? <Link to="/login">Back to login</Link>
          </div>
        </div>

        <p className="copyright">
          © 2026 SumItUp Inc. All rights reserved.
        </p>
      </div>
    </div>
  );
}