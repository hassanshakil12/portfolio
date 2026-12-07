import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useScrollDirection } from "../hooks/use-scroll-direction";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const isVisible = useScrollDirection();

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`site-header ${isVisible ? "nav-visible" : "nav-hidden"}`}
    >
      <a className="brand" href="#home" aria-label="Muhammad Hassan home">
        <span className="brand-mark">
          H<span>.</span>
        </span>
        <span className="brand-name">MUHAMMAD HASSAN</span>
      </a>

      <nav
        className={menuOpen ? "nav nav-open" : "nav"}
        aria-label="Main navigation"
      >
        {[
          ["About", "#about"],
          ["Work", "#work"],
          ["Expertise", "#expertise"],
          ["Experience", "#experience"],
        ].map(([label, href]) => (
          <a key={label} href={href} onClick={closeMenu}>
            {label}
          </a>
        ))}

        <a className="nav-cta" href="#contact" onClick={closeMenu}>
          Let's talk <ArrowUpRight size={14} />
        </a>
      </nav>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
};

export default Navbar;
