import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Alert from "../components/Alert";
import { auth } from "../utils/auth";
import "../styling/Login.css";

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: ""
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setAlerts([]);

    try {
      const response = await fetch("http://localhost:8000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        // Store user session
        auth.login({
          email: formData.email,
          role: data.role,
          redirect_to: data.redirect_to
        });

        addAlert("Login successful! Redirecting to upload page...", "success");
        setTimeout(() => {
          navigate(data.redirect_to || "/uploadVideo");
        }, 1500);
      } else {
        if (response.status === 404) {
          addAlert("User not found. Please check your email.", "error");
        } else if (response.status === 401) {
          addAlert("Invalid credentials. Please check your password.", "error");
        } else if (response.status === 400) {
          addAlert(data.detail || "Login failed. Please try again.", "error");
        } else {
          addAlert("Login failed. Please try again.", "error");
        }
      }
    } catch (error) {
      console.error("Login error:", error);
      addAlert("Network error. Please check your connection and try again.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-page">
      {/* Alerts */}
      {alerts.map(alert => (
        <Alert
          key={alert.id}
          message={alert.message}
          type={alert.type}
          onClose={() => removeAlert(alert.id)}
        />
      ))}

      <div className="bg-blur"></div>

      <div className="login-container">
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
            <h3>Welcome Back</h3>
            <p>Login to access your transcriptions and summaries.</p>
          </div>

          <form className="form" onSubmit={handleSubmit}>
            <label>
              Email Address
              <div className="input-wrapper">
                <span className="material-symbols-outlined icon">mail</span>
                <input
                  type="email"
                  name="email"
                  placeholder="name@university.edu"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </label>

            <label>
              Password
              <div className="input-wrapper">
                <span className="material-symbols-outlined icon">lock</span>
                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                />
                <span className="material-symbols-outlined show-pass">
                  visibility
                </span>
              </div>
              <div className="forgot-pass">
                <Link to="/forgot-password">Forgot password?</Link>
              </div>
            </label>

            <button type="submit" className="submit-btn" disabled={isLoading}>
              {isLoading ? "Logging In..." : "Log In"}
            </button>
          </form>

          <div className="divider">
            <span>Or continue with</span>
          </div>

          <a className="google-btn" href="#">
            <svg
              className="google-icon"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 48 48"
            >
              <path
                fill="#4285F4"
                d="M23.999 12.23c1.02 0 1.95.18 2.68.51l2.01-2.01C27.91 10.24 26.05 9.5 23.999 9.5 17.31 9.5 12 14.81 12 21.5s5.31 12 11.999 12c6.3 0 10.51-4.41 10.51-10.59 0-.7-.07-1.37-.19-2.03H23.999v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09 0-6.63-5.37-12-12-12z"
              />
            </svg>
            <span>Continue with Google</span>
          </a>

          <div className="signup-link">
            Don't have an account? <Link to="/register">Sign up for free</Link>
          </div>
        </div>

        <p className="copyright">
          © 2026 SumItUp Inc. All rights reserved.
        </p>
      </div>
    </div>
  );
}
