import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { href: "#experience", label: "ประสบการณ์" },
  { href: "#skills", label: "ทักษะ" },
  { href: "#projects", label: "ผลงาน" },
  { href: "#contact", label: "ติดต่อ" },
];

export default function Header({ isDark, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id], footer[id]");
    if (!sections.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
    document.body.classList.remove("nav-open");
  };

  const toggleMenu = () => {
    setMenuOpen((open) => {
      const next = !open;
      document.body.classList.toggle("nav-open", next);
      return next;
    });
  };

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`} id="header">
      <nav className="nav-wrap" aria-label="เมนูหลัก">
        <a className="brand" href="#top" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true" />
          Portfolio
        </a>
        <div className="theme-toggle">
          <button
            className="theme-btn"
            type="button"
            aria-label="สลับโหมดมืด/สว่าง"
            aria-checked={isDark}
            onClick={onToggleTheme}
          >
            <span className="theme-icon" aria-hidden="true">
              {isDark ? "☀️" : "🌙"}
            </span>
          </button>
        </div>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
          aria-label={menuOpen ? "ปิดเมนู" : "เปิดเมนู"}
          onClick={toggleMenu}
        >
          <span className="nav-toggle-bar" />
          <span className="nav-toggle-bar" />
          <span className="nav-toggle-bar" />
        </button>
        <div className="nav-links" id="nav-menu">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={activeId === item.href.slice(1) ? "is-active" : ""}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
