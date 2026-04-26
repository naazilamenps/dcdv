import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, profile } from "../data/mock";

const LegoHead = () => (
  <div className="lego-head" aria-hidden="true">
    <div className="lego-head-face">
      <span className="lego-eye lego-eye-l" />
      <span className="lego-eye lego-eye-r" />
      <span className="lego-smile" />
    </div>
    <div className="lego-head-stud" />
  </div>
);

const Header = ({ active = "home", onNavigate }) => {
  const [open, setOpen] = useState(false);

  const handleClick = (e, href) => {
    e.preventDefault();
    const id = href.replace("#", "");
    onNavigate?.(id);
    setOpen(false);
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#home" className="brand" onClick={(e) => handleClick(e, "#home")}>
          <LegoHead />
          <div className="brand-text">
            <span className="brand-name">{profile.name.toUpperCase()}</span>
            <span className="brand-role">{profile.role.toUpperCase()}</span>
          </div>
        </a>

        <nav className="main-nav" aria-label="Primary">
          {navLinks.map((l) => {
            const id = l.href.replace("#", "");
            const isActive = id === active;
            return (
              <a
                key={l.label}
                href={l.href}
                className={`nav-link ${isActive ? "is-active" : ""}`}
                onClick={(e) => handleClick(e, l.href)}
              >
                {l.label}
              </a>
            );
          })}
        </nav>

        <a
          href="#contact"
          className="connect-btn"
          onClick={(e) => handleClick(e, "#contact")}
        >
          <span className="connect-brick" aria-hidden="true">
            <span /> <span /> <span /> <span />
          </span>
          LET&apos;S CONNECT
        </a>

        <button
          className="menu-toggle"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="mobile-menu">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="mobile-link"
              onClick={(e) => handleClick(e, l.href)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="mobile-cta"
            onClick={(e) => handleClick(e, "#contact")}
          >
            LET&apos;S CONNECT
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;
