import React from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../utils/auth";

function Header() {
  const navigate = useNavigate();
  const user = auth.getUser();

  const handleLogout = () => {
    auth.logout();
    navigate("/login");
  };

  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">
          <div className="logo-icon">
            <span className="material-symbols-outlined">graphic_eq</span>
          </div>
          <h2>SumItUp</h2>
        </div>
      </div>
      <div className="header-right">
        <div className="user-info">
          <p>{user?.email || "User"}</p>
          <p>{user?.role === "admin" ? "Admin" : "Learner"} Plan</p>
        </div>
        <div className="user-avatar" style={{
          backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuBJQkVoO9Ccl7Iy4I2WzB7QB5Vp9oeCbqiqyVx_a8RExWQxEbgQlhmuVJkYiL3vptIKHKbZgPIu_5ChiF1fhoiQXCicZA0L0Gz1bTfq4QaSPxGT2_zokn11r4Yh2RAqe_azXGb-v07G0i32-QDX7zHAAnmX_ffZoywdNVdhPXlaB7PrsgD_l0uCUFt0k_l49QEzPoBCS81aNYvsvvfQvWWCU8g0N11w9_G5--3PjSsYi95qzx_R9_TdVPaxrQZMM6xQgGJ_oXFQGHgT")`
        }}>
          {!user?.email && <span className="material-symbols-outlined">person</span>}
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          <span className="material-symbols-outlined">logout</span>
          Logout
        </button>
      </div>
    </header>
  );
}

export default Header;
