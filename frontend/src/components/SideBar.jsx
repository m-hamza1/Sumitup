import React from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="workspace">
        <div className="workspace-header">
          <div className="workspace-icon">
            <span className="material-symbols-outlined">domain</span>
          </div>
          <div className="workspace-info">
            <h1>Academic Workspace</h1>
          </div>
        </div>
      </div>

      <div className="nav-links">
        <Link to="/" className="nav-item active">
          <span className="material-symbols-outlined">dashboard</span>
          Dashboard
        </Link>
        <Link to="/settings" className="nav-item">
          <span className="material-symbols-outlined">settings</span>
          Settings
        </Link>
      </div>
    </aside>
  );
}

export default Sidebar;
