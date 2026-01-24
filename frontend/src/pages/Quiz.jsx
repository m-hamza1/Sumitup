import React from "react";
import "../styling/Quiz.css";

function QuizPage() {
  return (
    <div className="quiz-page">

      {/* HEADER */}
      <header className="quiz-header">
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
      <main className="quiz-container">

        {/* BACK */}
        <a className="back-link" href="/summary">
          <span className="material-symbols-outlined">arrow_back</span>
          Back 
        </a>

        {/* TITLE */}
        <div className="quiz-title">
          <div>
            <h1>Quiz: Calculus Lecture 04</h1>
            <p>Test your understanding of derivatives, limits, and the chain rule.</p>
          </div>

          <div className="quiz-actions">
            {/* <button className="btn outline">
              <span className="material-symbols-outlined">bookmark</span>
              Save
            </button> */}
            <button className="btn primary">
              <span className="material-symbols-outlined">refresh</span>
              Regenerate
            </button>
          </div>
        </div>

        <p className="quiz-meta">
          <span className="material-symbols-outlined">list</span>
          5 Questions
        </p>

        {/* QUESTION CARD */}
        <div className="question-card">
          <div className="question-header">
            <h3>1. What is the derivative of f(x) = x²?</h3>
            <span className="status unanswered">Unanswered</span>
          </div>

          <div className="options">
            <label><input type="radio" name="q1" /> 2x</label>
            <label><input type="radio" name="q1" /> x</label>
            <label><input type="radio" name="q1" /> 2</label>
            <label><input type="radio" name="q1" /> x²</label>
          </div>

          <div className="card-footer">
            <button className="link-btn">
              Show Answer
              <span className="material-symbols-outlined">visibility</span>
            </button>
          </div>
        </div>

        {/* PROGRESS BAR */}
        <div className="quiz-footer">
          <div>
            <span className="progress-label">Progress</span>
            <div className="progress-row">
              <div className="progress-bar">
                <div className="progress-fill"></div>
              </div>
              <span className="progress-text">2/5 Answered</span>
            </div>
          </div>

          <button className="btn primary">Submit Quiz</button>
        </div>

      </main>
    </div>
  );
}

export default QuizPage;
