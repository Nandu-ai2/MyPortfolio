import React, { useState, useEffect } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("hero");

  // ✅ Track scroll position for active link highlight
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section");
      let current = "hero";

      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 80;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute("id");
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ Smooth scroll to section
  const handleNavClick = (e, id) => {
    e.preventDefault();
    const section = document.querySelector(id);
    section.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false); // close menu on mobile
  };

  return (
    <nav className="navbar container">
      <div className="logo">Kesireddy Nandu</div>

      <ul className={`nav-links ${isOpen ? "open" : ""}`}>
        <li>
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "#hero")}
            className={active === "hero" ? "active" : ""}
          >
            Home
          </a>
        </li>
        <li>
          <a
            href="#about"
            onClick={(e) => handleNavClick(e, "#about")}
            className={active === "about" ? "active" : ""}
          >
            About
          </a>
        </li>
        <li>
          <a
            href="#skills"
            onClick={(e) => handleNavClick(e, "#skills")}
            className={active === "skills" ? "active" : ""}
          >
            Skills
          </a>
        </li>
        <li>
          <a
            href="#portfolio"
            onClick={(e) => handleNavClick(e, "#portfolio")}
            className={active === "portfolio" ? "active" : ""}
          >
            Projects
          </a>
        </li>
        <li>
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className={active === "contact" ? "active" : ""}
          >
            Contact
          </a>
        </li>
      </ul>

      {/* Hamburger Menu */}
      <button
        className={`hamburger ${isOpen ? "toggle" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Menu"
        aria-expanded={isOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  );
};

export default Navbar;
