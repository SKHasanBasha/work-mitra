import React from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h1>WorkMitra</h1>
      </div>

      <div className="navbar-center">
        <ul className="navbar-links">
          <li><Link to="/">Dashboard</Link></li>
          <li><Link to="/workers">Workers</Link></li>
          <li><Link to="/Work">Work</Link></li>
          <li><Link to="/attendance">Attendance</Link></li>
          <li><Link to="/reports">Reports</Link></li>
        </ul>
      </div>

      <div className="navbar-right">
        <input
          type="text"
          placeholder="Search workers or jobs..."
          className="navbar-search"
        />
      </div>
    </nav>
  );
};

export default Navbar;
