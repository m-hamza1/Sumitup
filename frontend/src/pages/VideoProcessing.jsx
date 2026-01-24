import React, { useEffect, useRef, useState } from "react";
import "../styling/VideoProcessing.css";
import { useNavigate, useLocation } from "react-router-dom";
import Header from "../components/Header";

function VideoProcessing() {
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const filename = params.get("filename");

  const [status, setStatus] = useState("processing");
  const controllerRef = useRef(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!filename) return;

    controllerRef.current = new AbortController();

    // Start processing in backend
    fetch(`http://127.0.0.1:8000/api/process/${filename}`, {
      method: "POST",
      signal: controllerRef.current.signal,
    }).catch(err => console.log(err.name === "AbortError" ? "Fetch aborted" : err));

    // Poll for status
    intervalRef.current = setInterval(async () => {
      try {
        const res = await fetch(`http://127.0.0.1:8000/api/video_status?filename=${filename}`);
        const data = await res.json();
        setStatus(data.status);

        if (data.status === "done") {
          clearInterval(intervalRef.current);
          navigate(`/transcript?filename=${filename}`);
        }

        if (data.status === "failed" || data.status === "canceled") {
          clearInterval(intervalRef.current);
          navigate("/home");
        }
      } catch (err) {
        console.error(err);
      }
    }, 2000);

    return () => {
      clearInterval(intervalRef.current);
      controllerRef.current.abort();
    };
  }, [filename, navigate]);

  const handleCancel = async () => {
    try {
      await fetch(`http://127.0.0.1:8000/api/cancel/${filename}`, { method: "POST" });
      setStatus("canceled");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <Header />
      <div className="video-page">
        <div className="header-row">
          <button className="back-btn" onClick={() => navigate("/home")}>
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
        </div>

        <main className="main">
          <div className="container">
            <div className="page-header">
              <h1>Processing Media</h1>
              <div className="video-name">
                <span className="material-symbols-outlined">movie</span>
                <p>{filename || "Processing video..."}</p>
              </div>
            </div>

            <div className="processing-card">
              <div className="video-preview">
                <div className="video-bg" style={{
                  backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBVBF8qxtipbvtFJQCQfIEs3oQIG7j4WEqp-wW2cBsUN5uHJVzSqKQ1AeHtBBoTGDqHdIrsxIKCxBOgWuGsbsto36OJmUhoan_A-dO4oMAIxaGnyGkuTzZ1eF7buPYDL0FgaM0OzRve8UWWh9VG4wsqZYbB-5AKKap2L6BVBVzJxpEUB-71JAoF35AhISSPUEtUnAx38HRGQT67RUHuoSH07y3MWOiOCsYqtuIwQ6pAts-z51lbNWEvRBTuF5OEQPhLvcOE1cXvXY3Y")',
                }}></div>
                <div className="video-overlay"><div className="spinner"></div></div>
              </div>

              <div className="processing-info">
                <div className="status">
                  <span className="material-symbols-outlined animate-pulse">
                    {status === "canceled" ? "cancel" : status === "done" ? "check_circle" : "sync"}
                  </span>
                  <span className="status-text">{status}</span>
                </div>

                <div className="progress-section">
                  <div className="progress-header">
                    <span>
                      {status === "canceled" ? "Processing canceled" : status === "done" ? "Processing complete" : "Processing..."}
                    </span>
                  </div>

                  <div className="progress-bar">
                    <div className="progress-bar-fill" style={{
                      width: status === "canceled" ? "0%" : status === "done" ? "100%" : "50%",
                    }}></div>
                  </div>

                  <p className="progress-note">
                    {status === "canceled"
                      ? "You canceled the processing."
                      : status === "done"
                      ? "Video ready."
                      : "Please do not close this window while processing is active."}
                  </p>
                </div>

                {status === "processing" && (
                  <div className="cancel-btn">
                    <button onClick={handleCancel}>
                      <span className="material-symbols-outlined">cancel</span>
                      Cancel Processing
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}

export default VideoProcessing;
