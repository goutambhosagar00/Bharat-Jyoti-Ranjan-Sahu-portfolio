import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import "../styles/navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <>
      <nav className="navbar">
        {/* LOGO → HOME */}
        <Link to="/" className="nav-logo" onClick={closeMenu}>
          🎓 <span>Dr. Bharat Jyoti Ranjan Sahu</span>
        </Link>

        {/* DESKTOP LINKS */}
        <ul className="nav-links">
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/research">Research</NavLink></li>
          <li><NavLink to="/experience">Experience</NavLink></li>
          <li><NavLink to="/publications">Publications</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>

          <li className="nav-btn">
            <Link to="/research">View Research</Link>
          </li>
        </ul>

        {/* HAMBURGER */}
        <div className="hamburger" onClick={() => setOpen(true)}>☰</div>
      </nav>

      {/* MOBILE MENU */}
      <div className={`mobile-menu ${open ? "show" : ""}`}>
        <div className="mobile-header">
          {/* LOGO → HOME (MOBILE) */}
          <Link to="/" className="nav-logo" onClick={closeMenu}>
            🎓 <span>Dr. Bharat Jyoti Ranjan Sahu</span>
          </Link>

          <div className="close" onClick={closeMenu}>✕</div>
        </div>

        <ul className="mobile-links">
          <li><NavLink to="/about" onClick={closeMenu}>About</NavLink></li>
          <li><NavLink to="/research" onClick={closeMenu}>Research</NavLink></li>
          <li><NavLink to="/experience" onClick={closeMenu}>Experience</NavLink></li>
          <li><NavLink to="/publications" onClick={closeMenu}>Publications</NavLink></li>
          <li><NavLink to="/contact" onClick={closeMenu}>Contact</NavLink></li>
        </ul>
      </div>
    </>
  );
}
