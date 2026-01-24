import "../styling/MindMap.css";

function MindMap() {
  return (
    <div className="mindmap-page">

      {/* HEADER */}
      <header className="mindmap-header">
        <div className="header-left">
          <a className="back-link" href="/summary">
          <span className="material-symbols-outlined">arrow_back</span>
          Back 
        </a>
          <h2>SumItUp</h2>

          <div className="file-badge">
            <span className="material-symbols-outlined">description</span>
            Calculus_Lecture_04.mp3
          </div>
        </div>

        <div className="header-right">
          <a href="#">Dashboard</a>
          <a href="#">My Library</a>
          <div className="avatar"></div>
        </div>
      </header>

      {/* BODY */}
      <div className="mindmap-layout">

        {/* LEFT SIDEBAR */}
        <aside className="mindmap-sidebar">
          <div className="sidebar-header">
            <h3>Mind Map</h3>
            <p>Generated from transcript</p>
          </div>

          <div className="sidebar-section">
            <h4>Outline</h4>
            <ul>
              <li className="active">Calculus Concepts</li>
              <li className="nested">Derivatives</li>
              <li className="nested">Integrals</li>
              <li className="nested">Limits</li>
              <li className="deep">Definition</li>
              <li className="deep">Properties</li>
            </ul>
          </div>

          <div className="sidebar-section actions">
            <button className="btn primary">
              <span className="material-symbols-outlined">save</span>
              Save Map
            </button>
            <button className="btn secondary">
              <span className="material-symbols-outlined">download</span>
              Export PDF
            </button>
          </div>
        </aside>

        {/* MIND MAP CANVAS */}
        <main className="mindmap-canvas">
          <div className="canvas-grid">
            <div className="node center">
              <h3>Calculus Basics</h3>
              <p>Lecture 04 Overview</p>
            </div>

            <div className="node right top">
              <h4>Derivatives</h4>
              <p>Rate of change</p>
            </div>

            <div className="node left top">
              <h4>Integrals</h4>
              <p>Accumulation</p>
            </div>

            <div className="node bottom">
              <h4>Limits</h4>
              <p>Approaching a value</p>
            </div>

            {/* CONNECTOR LINES */}
            <svg className="connections">
              <path d="M400 300 Q550 250 650 200" />
              <path d="M400 300 Q250 250 150 200" />
              <path d="M400 300 Q400 450 400 520" />
            </svg>
          </div>

          {/* FOOTER STATS */}
          <div className="mindmap-stats">
            <span><i className="dot green"></i> 3 Main Topics</span>
            <span><i className="dot blue"></i> 5 Sub-concepts</span>
            <span><i className="dot purple"></i> 2 Notes</span>
          </div>
        </main>

      </div>
    </div>
  );
}

export default MindMap;
