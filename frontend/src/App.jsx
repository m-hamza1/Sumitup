import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Dashboard from "./pages/Home";
import Settings from "./pages/Settings";
import UploadVideo from "./pages/UploadVideo";
import VideoProcessing from "./pages/VideoProcessing";
import Transcript from "./pages/Transcript";
import Summary from "./pages/Summary";
import QuizPage from "./pages/Quiz";
import MindMap from "./pages/MindMap";
import Flashcards from "./pages/FlashCards";
import { auth } from "./utils/auth";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check authentication status on app load
    setIsAuthenticated(auth.isAuthenticated());
    setIsLoading(false);

    // Listen for auth changes (login/logout) so protected routes update immediately
    const handleAuthChange = () => {
      setIsAuthenticated(auth.isAuthenticated());
    };
    window.addEventListener("authChange", handleAuthChange);
    return () => window.removeEventListener("authChange", handleAuthChange);
  }, []);

  // Protected Route component
  const ProtectedRoute = ({ children }) => {
    if (isLoading) return <div>Loading...</div>;
    return isAuthenticated ? children : <Navigate to="/login" />;
  };

  // Auth Route component (redirects to home if already authenticated)
  const AuthRoute = ({ children }) => {
    if (isLoading) return <div>Loading...</div>;
    return !isAuthenticated ? children : <Navigate to="/home" />;
  };

  return (
    <Routes>
      {/* Public auth routes */}
      <Route path="/" element={<Navigate to="/register" />} />
      <Route path="/register" element={<AuthRoute><Register /></AuthRoute>} />
      <Route path="/login" element={<AuthRoute><Login /></AuthRoute>} />
      <Route path="/forgot-password" element={<AuthRoute><ForgotPassword /></AuthRoute>} />
      <Route path="/reset-password" element={<AuthRoute><ResetPassword /></AuthRoute>} />

      {/* Protected routes */}
      <Route path="/home" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
      <Route path="/uploadVideo" element={<ProtectedRoute><UploadVideo /></ProtectedRoute>} />
      <Route path="/videoprocessing" element={<ProtectedRoute><VideoProcessing /></ProtectedRoute>} />
      <Route path="/transcript" element={<ProtectedRoute><Transcript /></ProtectedRoute>} />
      <Route path="/summary" element={<ProtectedRoute><Summary /></ProtectedRoute>} />
      <Route path="/quiz" element={<ProtectedRoute><QuizPage /></ProtectedRoute>} />
      <Route path="/mindmap" element={<ProtectedRoute><MindMap /></ProtectedRoute>} />
      <Route path="/flashcards" element={<ProtectedRoute><Flashcards /></ProtectedRoute>} />
    </Routes>
  );
}

export default App;
