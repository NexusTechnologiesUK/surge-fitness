import { useState } from "react";
import { Zap, Menu, X } from "lucide-react";

const LINKS = [
  { label: "Classes", href: "#classes" },
  { label: "Trainers", href: "#trainers" },
  { label: "Reviews", href: "#reviews" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div
        className="container hero-in-1"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "18px 40px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontFamily: "var(--font-display)",
            fontSize: "20px",
            color: "var(--ink)",
          }}
        >
          <Zap size={20} color="var(--surge)" fill="var(--surge)" aria-hidden="true" />
          SURGE
        </div>

        <nav style={{ display: "flex", gap: "32px" }} className="desktop-nav">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <a href="#coach" className="book-btn-header">
            <button className="btn btn-primary btn-sm">Book a class</button>
          </a>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            style={{
              background: "none",
              border: "none",
              color: "var(--ink)",
              cursor: "pointer",
              alignItems: "center",
            }}
            className="mobile-menu-btn"
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          className="container"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            padding: "0 40px 20px",
          }}
        >
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a href="#coach" onClick={() => setMenuOpen(false)}>
            <button className="btn btn-primary btn-sm" style={{ width: "100%" }}>
              Book a class
            </button>
          </a>
        </div>
      )}
    </header>
  );
}
