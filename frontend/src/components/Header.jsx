import React from "react";
import "../styles/Header.css";

const Header = () => (
  <header className="header">
    <div className="header-logo">Turf Management</div>
    <nav className="header-nav">
      <a href="/booking">Bookings</a>
      <a href="/user-analytics">Dashboard</a>
      <a href="/admin-analytics">Analytics</a>
      <a href="/settings">Settings</a>
    </nav>
    <div className="header-account">
      <span>John Doe</span>
      <img
        src="https://via.placeholder.com/40"
        alt="avatar"
        className="header-avatar"
      />
    </div>
  </header>
);

export default Header;
