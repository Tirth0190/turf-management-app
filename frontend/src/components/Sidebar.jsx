import React from "react";
import { Link } from "react-router-dom";
import "../styles/Sidebar.css";

const Sidebar = () => (
  <aside className="sidebar">
    <div className="sidebar-logo">Turf Management</div>
    <nav>
      <Link to="/admin-dashboard">Dashboard</Link>
      <Link to="/booking">Bookings</Link>
      <Link to="/profile">Users</Link>
      <Link to="/admin-analytics">Analytics</Link>
      <Link to="/settings">Settings</Link>
    </nav>
  </aside>
);

export default Sidebar;
