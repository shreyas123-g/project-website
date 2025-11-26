// src/components/Navbar.jsx
import React, { useState, useEffect } from "react";

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Use IntersectionObserver to toggle scrolled state when the hero leaves the viewport
    if (typeof IntersectionObserver !== "undefined") {
      const heroEl = document.querySelector(".hero");
      if (!heroEl) return;
      const io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          // when hero is not intersecting, mark scrolled true
          setScrolled(!entry.isIntersecting);
        },
        { root: null, threshold: 0 }
      );
      io.observe(heroEl);
      return () => io.disconnect();
    }

    // Fallback for browsers without IntersectionObserver
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`navbar shadow-sm ${scrolled ? "scrolled" : ""}`}>
        <div className="container nav-inner">
          <div className="nav-left">
            <a href="/" className="logo-link" aria-label="Fleur homepage">
              {/* swap to a darker logo when scrolled; add `/public/logo-fleur-dark.png` if you want a dark variant */}
              <img
                src={scrolled ? "/logo-fleur-dark.svg" : "/logo-fleur.svg"}
                alt="fleur"
                className="logo-img"
              />
            </a>
          </div>

          <nav className="nav-center">
            <ul>
              <li className="active">Home</li>
              <li>Pages</li>
              <li>Portfolio</li>
              <li>Blog</li>
              <li>Shop</li>
              <li>Elements</li>
            </ul>
          </nav>

          <div className="nav-right">
            <button className="icon-btn badge-btn" aria-label="Cart">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <path d="M6 6H21L20 12H8L6 6Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="10" cy="19" r="1" fill="currentColor"/>
                <circle cx="18" cy="19" r="1" fill="currentColor"/>
              </svg>
              <span className="badge">0</span>
            </button>
            <button className="icon-btn" aria-label="Search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.4"/>
                <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
              </svg>
            </button>
            <button
              className="hamburger"
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
            >
              <span className="hamburger-line" />
              <span className="hamburger-line" />
              <span className="hamburger-line" />
            </button>
          </div>
        </div>
      </header>

      {/* Side drawer that contains the header links and additional items */}
      <div className={`side-drawer ${drawerOpen ? "open" : ""}`} role="dialog" aria-hidden={!drawerOpen}>
        <div className="drawer-header">
          <a href="/" className="drawer-logo" aria-label="Fleur homepage">
            <img src="/logo-fleur.png" alt="fleur" className="drawer-logo-img" />
          </a>
          <button className="icon-btn" aria-label="Close menu" onClick={() => setDrawerOpen(false)}>
            ✕
          </button>
        </div>

        <nav className="drawer-nav">
          <ul>
            <li className="active">Home</li>
            <li>Pages</li>
            <li>Portfolio</li>
            <li>Blog</li>
            <li>Shop</li>
            <li>Elements</li>
          </ul>
        </nav>

        <div className="drawer-actions">
          <button className="primary-btn">View Demos</button>
        </div>
      </div>

      {/* Backdrop for the drawer */}
      <div className={`drawer-backdrop ${drawerOpen ? "open" : ""}`} onClick={() => setDrawerOpen(false)} />
    </>
  );
};

export default Navbar;
