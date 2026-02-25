import { useState, useEffect, useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { FiSun, FiMoon } from "react-icons/fi";
export default function Navbar() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const { dark, setDark } = useContext(ThemeContext);

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.6 }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <h3 className="logo">Nova Digital</h3>

        {/* NAV LINKS */}
        <div className={`nav-links ${open ? "open" : ""}`}>
           <a
    href="#about"
    className={active === "about" ? "active" : ""}
    onClick={() => setOpen(false)}
  >
    About
  </a>
          <a
            href="#services"
            className={active === "services" ? "active" : ""}
            onClick={() => setOpen(false)}
          >
            Services
          </a>

          <a
            href="#portfolio"
            className={active === "portfolio" ? "active" : ""}
            onClick={() => setOpen(false)}
          >
            Portfolio
          </a>

          <a
            href="#contact"
            className={active === "contact" ? "active" : ""}
            onClick={() => setOpen(false)}
          >
            Contact
          </a>

          {/* 🌙 DARK MODE TOGGLE */}
         <button
  className="theme-toggle"
  onClick={() => setDark(!dark)}
>
  {dark ? <FiSun size={18} /> : <FiMoon size={18} />}
</button>
        </div>

        {/* HAMBURGER */}
        <div className="hamburger" onClick={() => setOpen(!open)}>
          ☰
        </div>
      </div>
    </nav>
  );
}