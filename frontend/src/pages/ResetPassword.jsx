import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Alert from "../components/Alert";
import "../styling/ResetPassword.css";

export default function ResetPassword() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({
    token: searchParams.get("token") || "",
    new_password: "",
    confirm_password: ""
  });
  const [alerts, setAlerts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const addAlert = (message, type = "info") => {
    const id = Date.now();
    setAlerts(prev => [...prev, { id, message, type }]);
    return id;
  };

  const removeAlert = (id) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id));
  };

  const validatePassword = (password) => {
    if (password.length < 8) return "Password must be at least 8 characters long";
    if (!/[A-Za-z]/.test(password)) return "Password must contain at least one letter";
    if (!/[0-9]/.test(password)) return "Password must contain at least one number";
    return null;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Real-time password validation
    if (name === "new_password" && value.length > 0) {
      const error = validatePassword(value);
      if (error) {
        addAlert(error, "warning");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlerts([]);

    // Validate passwords match
    if (formData.new_password !== formData.confirm_password) {
      addAlert("Passwords do not match", "error");
      return;
    }

    // Validate password strength
    const passwordError = validatePassword(formData.new_password);
    if (passwordError) {
      addAlert(passwordError, "error");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:8000/auth/reset-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token: formData.token,
          new_password: formData.new_password
        }),
      });

      const data = await response.json();

      if (response.ok) {
        addAlert("Password reset successful! Redirecting to login...", "success");
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      } else {
        addAlert(data.detail || "Failed to reset password.", "error");
      }
    } catch (error) {
      console.error("Reset password error:", error);
      addAlert("Network error. Please check your connection.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="reset-password-page">
      {/* Alerts */}
      {alerts.map(alert => (
        <Alert
          key={alert.id}
          message={alert.message}
          type={alert.type}
          onClose={() => removeAlert(alert.id)}
        />
      ))}

      <div className="reset-password-container">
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
            <p>Enter your new password below.</p>
          </div>

          <form className="form" onSubmit={handleSubmit}>
            <label>
              Reset Token
              <div className="input-wrapper">
                <span className="material-symbols-outlined icon">key</span>
                <input
                  type="text"
                  name="token"
                  placeholder="Enter reset token"
                  value={formData.token}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </label>

            <label>
              New Password
              <div className="input-wrapper">
                <span className="material-symbols-outlined icon">lock</span>
                <input
                  type="password"
                  name="new_password"
                  placeholder="Enter new password"
                  value={formData.new_password}
                  onChange={handleInputChange}
                  required
                />
                <span className="material-symbols-outlined show-pass">
                  visibility
                </span>
              </div>
              <div className="password-hint">
                Password must be at least 8 characters with letters and numbers
              </div>
            </label>

            <label>
              Confirm New Password
              <div className="input-wrapper">
                <span className="material-symbols-outlined icon">lock</span>
                <input
                  type="password"
                  name="confirm_password"
                  placeholder="Confirm new password"
                  value={formData.confirm_password}
                  onChange={handleInputChange}
                  required
                />
                <span className="material-symbols-outlined show-pass">
                  visibility
                </span>
              </div>
            </label>

            <button type="submit" className="submit-btn" disabled={isLoading}>
              {isLoading ? "Resetting..." : "Reset Password"}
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