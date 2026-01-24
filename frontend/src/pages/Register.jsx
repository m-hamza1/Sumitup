import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Alert from "../components/Alert";
import { auth } from "../utils/auth";
import "../styling/Register.css";

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    full_name: "",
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

  const validatePassword = (password) => {
    const errors = [];

    if (password.length < 8) {
      errors.push("Password must be at least 8 characters long");
    }

    if (!/[A-Za-z]/.test(password)) {
      errors.push("Password must contain at least one letter");
    }

    if (!/[0-9]/.test(password)) {
      errors.push("Password must contain at least one number");
    }

    return errors;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Real-time password validation
    if (name === "password" && value.length > 0) {
      const errors = validatePassword(value);
      if (errors.length > 0) {
        addAlert(errors[0], "warning");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Clear previous alerts
    setAlerts([]);

    // Validate password
    const passwordErrors = validatePassword(formData.password);
    if (passwordErrors.length > 0) {
      passwordErrors.forEach(error => addAlert(error, "error"));
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch("http://localhost:8000/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        addAlert("Registration successful! Redirecting to upload page...", "success");
        setTimeout(() => {
          navigate("/uploadVideo");
        }, 2000);
      } else {
        addAlert(data.detail || "Registration failed. Please try again.", "error");
      }
    } catch (error) {
      console.error("Registration error:", error);
      addAlert("Network error. Please check your connection and try again.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="register-page">
      {/* Alerts */}
      {alerts.map(alert => (
        <Alert
          key={alert.id}
          message={alert.message}
          type={alert.type}
          onClose={() => removeAlert(alert.id)}
        />
      ))}

      {/* Header */}
      <header className="header">
        <div className="logo">
          <div className="logo-icon">
            <span className="material-symbols-outlined">graphic_eq</span>
          </div>
          <h2>SumItUp</h2>
        </div>
        <div>
          <a href="#">Help</a>
        </div>
      </header>

      {/* Main */}
      <main className="main">
        <div className="card">
          <div className="card-header">
            <h1>Create your account</h1>
            <p>Transcribe, summarize, and learn faster.</p>
          </div>

          <div className="google-btn">
            <svg viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            <span>Sign up with Google</span>
          </div>

          <div className="or-divider">
            <span>or</span>
          </div>

          <form className="form" onSubmit={handleSubmit}>
            <label>
              Full Name
              <div className="input-wrapper">
                <span className="material-symbols-outlined icon">person</span>
                <input
                  type="text"
                  name="full_name"
                  placeholder="Enter your full name"
                  value={formData.full_name}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </label>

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
              <div className="password-hint">
                Password must be at least 8 characters with letters and numbers
              </div>
            </label>

            <button type="submit" className="submit-btn" disabled={isLoading}>
              {isLoading ? "Creating Account..." : "Create Account"}
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </form>

          <div className="card-footer">
            Already have an account? <Link to="/login">Log in</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
