import React from "react";
import "../styling/Flashcards.css";

function Flashcards() {
  return (
    <div className="flashcards-page">

      {/* HEADER */}
      <header className="main-header">
        <div className="header-left">
          <span className="material-symbols-outlined logo">auto_stories</span>
          <h2>SumItUp</h2>

         
        </div>

        <div className="header-right">
          <a href="#">Dashboard</a>
          <a href="#">My Library</a>
          <div className="avatar"></div>
        </div>
      </header>

      {/* MAIN */}
      <main className="flashcards-container">

        {/* TITLE */}
        <div className="page-header">
          

          <div className="title-row">
            <a className="back-link" href="/summary">
            <span className="material-symbols-outlined">arrow_back</span>
            Back 
          </a>
            <h1>Flashcards</h1>

            <div className="file-chip">
              <span className="material-symbols-outlined">description</span>
              Calculus_Lecture_04.mp3
            </div>
          </div>
        </div>

        {/* PROGRESS */}
        <div className="progress-row">
          <div className="progress-text">
            <strong>Card 5</strong> <span>of 24</span>
          </div>

          <div className="progress-bar">
            <div className="progress-fill"></div>
          </div>
        </div>

        {/* FLASHCARD */}
        <div className="flashcard">
          <span className="badge">Definition</span>

          <h3>Geometric Interpretation of the Derivative</h3>
          <p>(at a specific point <code>x</code>)</p>

          <div className="flip-hint">
            <span className="material-symbols-outlined">rotate_right</span>
            Click to flip
          </div>
        </div>

        {/* CONTROLS */}
        <div className="controls">
          <button className="nav-btn">
            <span className="material-symbols-outlined">arrow_back</span>
            Previous
          </button>

          <button className="btn-primary">
            <span className="material-symbols-outlined">visibility</span>
            Show Answer
          </button>

          <button className="nav-btn">
            Next
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>

      </main>
    </div>
  );
}

export default Flashcards;
