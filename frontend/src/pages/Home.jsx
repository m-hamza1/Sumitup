import React from "react";
import Header from "../components/Header";
import Sidebar from "../components/SideBar";
import "../styling/Dashboard.css"

function Dashboard() {
  return (
    <div className="dashboard">
      <Header />
      <div className="main-content">
        <Sidebar />
        <main className="content">
          <div className="hero-card">
            <div className="hero-text">
              <h1>Transform your lectures into knowledge</h1>
              <p>
                Upload video files to get started with AI-powered transcription, summarization, and key insight extraction.
              </p>
            </div>
            <div className="hero-actions">
              <a href="/uploadVideo" className="upload-btn">
                <span className="material-symbols-outlined">upload_file</span>
                Upload Video
              </a>
              <p className="upload-info">Supports MP4, MOV, MP3 up to 2GB</p>
            </div>
          </div>

          <section className="recent-summaries">
            <div className="section-header">
              <h2>Recent Summaries</h2>
              <a href="#">View All</a>
            </div>

            <div className="summary-grid">
              {/* You can map over summaries here */}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
