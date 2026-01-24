import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../styling/UploadVideo.css";
import Header from "../components/Header";

function UploadVideo() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [file, setFile] = useState(null);
  const [youtubeLink, setYoutubeLink] = useState("");
  const [loading, setLoading] = useState(false);

  const handleDragAreaClick = () => {
    if (youtubeLink) return;

    if (file) {
      setFile(null);
      fileInputRef.current.value = "";
      return;
    }

    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setYoutubeLink("");
    }
  };

  const handleYoutubeChange = (e) => {
    const value = e.target.value;
    setYoutubeLink(value);
    if (value) {
      setFile(null);
      fileInputRef.current.value = "";
    }
  };

  const handleGenerateSummary = async () => {
    if (!file && !youtubeLink) {
      alert("Please upload or paste a link");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    if (file) formData.append("file", file);
    else formData.append("youtube_url", youtubeLink);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.filename) {
        navigate(`/videoprocessing?filename=${data.filename}`);
      }
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Header />
      <div className="upload-page-content">
        <div className="upload-container">
          <div className="header-row">
            <button className="back-btn" onClick={() => navigate("/home")}>
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <div className="page-header">
              <h1>Upload or Import Video</h1>
              <p>Transcribe, summarize, and learn from your content effortlessly.</p>
            </div>
          </div>

          <div className="upload-card">
            <div className="upload-tabs">
              <button className="tab active">
                <span className="material-symbols-outlined">cloud_upload</span>
                Upload File
              </button>
            </div>

            <div className="upload-body">
              <div
                className="drag-area"
                onClick={handleDragAreaClick}
                style={{ opacity: youtubeLink ? 0.5 : 1 }}
              >
                <div className="icon-circle">
                  <span className="material-symbols-outlined">folder_open</span>
                </div>
                <p>
                  <span className="highlight">{file ? file.name : "Click to browse"}</span>
                </p>
                {!file && !youtubeLink && (
                  <div className="file-types">
                    <span>MP4</span>
                    <span>MOV</span>
                    <span>AVI</span>
                  </div>
                )}
                <input
                  type="file"
                  accept="video/*"
                  ref={fileInputRef}
                  style={{ display: "none" }}
                  onChange={handleFileChange}
                  disabled={!!youtubeLink}
                />
              </div>

              <div className="or-line">Or paste a link</div>

              <div className="link-input">
                <div className="input-icon">
                  <span className="material-symbols-outlined">youtube_activity</span>
                </div>
                <input
                  type="text"
                  placeholder="Paste a YouTube URL here..."
                  value={youtubeLink}
                  onChange={handleYoutubeChange}
                  disabled={!!file}
                />
              </div>

              <div className="generate-btn">
                <button className="btn" onClick={handleGenerateSummary} disabled={loading}>
                  <span className="material-symbols-outlined">auto_awesome</span>
                  {loading ? "Processing..." : "Generate Summary"}
                </button>
              </div>
            </div>
          </div>

          <div className="pro-tip">
            <span className="material-symbols-outlined">lightbulb</span>
            <div>
              <p className="tip-title">Pro Tip</p>
              <p className="tip-text">For best results, ensure audio is clear and background noise is minimal.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UploadVideo;
