import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styling/Settings.css';

const Settings = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleToggle = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className="settings-page">
      {/* Sidebar Section */}
      <aside className="sidebar">
        <div className="sidebar-top">
          <div className="logo-section">
            <div className="logo-icon">
              <span className="material-symbols-outlined">graphic_eq</span>
            </div>
            <div className="logo-text">
              <h1>SumItUp</h1>
              <p>Academic AI Tool</p>
            </div>
          </div>

          <nav className="nav-links">
            <Link to="/home" className="nav-item">
              <span className="material-symbols-outlined">dashboard</span>
              Dashboard
            </Link>
            <Link to="/settings" className="nav-item active">
              <span className="material-symbols-outlined">settings</span>
              Settings
            </Link>
          </nav>
        </div>

        <div className="user-info">
          <div className="user-avatar">
            <span className="material-symbols-outlined">person</span>
          </div>
          <div className="user-details">
            <p>Dr. Alex Smith</p>
            <span>alex.smith@uni.edu</span>
          </div>
        </div>
      </aside>

      {/* Main Content Section */}
      <main className="main-content">
        {/* Container to stack header and card vertically */}
        <div className="settings-container">
          
          {/* Header */}
          <div className="page-header">
            <h1>General Settings</h1>
            <div className="breadcrumb">
              <span>Settings</span>
              <span className="material-symbols-outlined" style={{ fontSize: '12px' }}>chevron_right</span>
              <span>Appearance & Accessibility</span>
            </div>
          </div>

          {/* Theme Card (Now Beneath Header) */}
          <div className="theme-card">
            <div className="theme-header">
              <div className="theme-icon">
                <span className="material-symbols-outlined">light_mode</span>
              </div>
              <h2>Interface Theme</h2>
            </div>
            
            <div className="theme-body">
              <div>
                <p>Current Mode:</p>
                <p style={{ fontSize: '18px', marginTop: '4px' }}>{isDarkMode ? 'Dark' : 'Light'}</p>
              </div>
              
              <button 
                className={`theme-toggle ${isDarkMode ? 'active' : ''}`} 
                onClick={handleToggle}
              >
                <span className="material-symbols-outlined">
                  {isDarkMode ? 'dark_mode' : 'dark_mode'}
                </span>
                <span>Change theme to {isDarkMode ? 'light' : 'dark'} theme</span>
              </button>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default Settings;