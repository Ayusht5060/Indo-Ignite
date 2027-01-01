
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Activity,
  Menu,
  X,
  GraduationCap,
  ChevronDown,
} from "lucide-react";

import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Product", path: "/product" },
    { name: "Sensors", path: "/sensors" },
    { name: "Customization", path: "/customization" },
    { name: "Installation", path: "/installation" },
    { name: "Manuals", path: "/manuals" },
  ];

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="mhm-navbar">
      <div className="navbar-container">

        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <div className="brand-icon">
            <Activity size={27} />
          </div>

          <div className="brand-text">
            <span>II</span>
            <small>IndoIgnite</small>
          </div>
        </Link>

        <nav className={`navbar-links ${menuOpen ? "active" : ""}`}>
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive ? "nav-link active-link" : "nav-link"
              }
            >
              {link.name}
            </NavLink>
          ))}

          <NavLink
            to="/courses"
            onClick={closeMenu}
            className={({ isActive }) =>
              isActive ? "nav-link academy-link active-link" : "nav-link academy-link"
            }
          >
            <GraduationCap size={17} />
            Academy
          </NavLink>

          <Link to="/contact" className="navbar-contact" onClick={closeMenu}>
            Contact Us
            <ChevronDown size={15} />
          </Link>
        </nav>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>
    </header>
  );
}
