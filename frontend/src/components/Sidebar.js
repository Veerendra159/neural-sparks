import React from "react";
import "./Sidebar.css";

const Sidebar = ({ darkMode, setDarkMode }) => {
  return (
    <div className={darkMode ? "sidebar dark" : "sidebar light"}>
      <h2>CodeRefine</h2>
      <ul>
        <li>Analyze Code</li>
        <li>Settings</li>
        <li>History</li>
        <li>About</li>
      </ul>
      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>
    </div>
  );
};

export default Sidebar;


