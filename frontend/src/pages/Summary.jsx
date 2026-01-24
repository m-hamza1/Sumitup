import React from "react";
import "../styling/Summary.css";
import { useNavigate } from "react-router-dom";

export default function LectureSummary() {
  const navigate = useNavigate();

  return (
    <div className="lecture-page">
      <header className="header">
        <div className="header-left">
          <div className="logo">
            <span className="material-symbols-outlined">graphic_eq</span>
          </div>
          <h2>SumItUp</h2>
          <span className="lecture-title">Lecture 4: Quantum Mechanics</span>
        </div>
        <div className="header-right">
          <a href="#">Dashboard</a>
          <a href="#">My Library</a>
          <button className="btn-primary">Share</button>
          <button className="btn-secondary">Save</button>
          <button className="profile-btn">
            <span className="material-symbols-outlined">account_circle</span>
          </button>
        </div>
      </header>

      <div className="content-wrapper">
        <aside className="sidebar-left">
          <nav>
            <button className="active">
              <span className="material-symbols-outlined">description</span>
              Transcript
            </button>
            <button onClick={() => navigate("/summary")}>
              <span className="material-symbols-outlined">summarize</span>
              Summary
            </button>
            <button>
              <span className="material-symbols-outlined">edit_note</span>
              Notes
            </button>
            <button onClick={() => navigate("/quiz")}>
              <span className="material-symbols-outlined">quiz</span>
              Quiz
            </button>
            <button onClick={() => navigate("/mindmap")}>
              <span className="material-symbols-outlined">account_tree</span>
              Mind Map
            </button>
            <button onClick={() => navigate("/flashcards")}>
              <span className="material-symbols-outlined">style</span>
              Flashcards
            </button>
          </nav>
        </aside>

        <main className="lecture-main">
          <div className="video-section">
            <div className="video-placeholder">
              <button className="play-btn">
                <span className="material-symbols-outlined">play_arrow</span>
              </button>
            </div>
          </div>

          <div className="language-tabs">
            <span className="tab active">English</span>
            <span className="tab">Urdu</span>
          </div>

          <div className="summary-header">
            <h2>Detailed Summary</h2>
            <select>
              <option>Default</option>
              <option>Beginner</option>
              <option>Moderate</option>
              <option>Advanced</option>
            </select>
          </div>

          <div className="card">
            <h3>✨ Executive Overview</h3>
            <p>
              This lecture explores the fundamental principles of Quantum
              Mechanics, focusing on the Double Slit Experiment as a primary
              demonstration of wave-particle duality. Subatomic particles like
              electrons exhibit both wave and particle behavior depending on
              observation.
            </p>
          </div>
        </main>

        <aside className="notes">
          <h3>Create Notes</h3>
          <textarea placeholder="Start writing your notes here..."></textarea>
          <div className="actions">
            <button className="btn-secondary">Edit</button>
            <button className="btn-primary">Save</button>
          </div>

          <div className="tools">
            <button>Generate Quiz</button>
            <button>Generate Flashcards</button>
            <button>Generate Mind Map</button>
          </div>
        </aside>
      </div>
    </div>
  );
}
