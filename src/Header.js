import React from "react";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="logo">My Profile</div>
      <nav className="nav-links">
        <a href="#home" className="nav-btn">Home</a>
        <a href="#about" className="nav-btn">About</a>
        <a href="#projects" className="nav-btn">Projects</a>
        <a href="#internships" className="nav-btn">Internships</a>
        <a href="#skills" className="nav-btn">Skills</a>
        <a href="#contact" className="nav-btn">Contact</a>
      </nav>
    </header>
  );
}

export default Header;
