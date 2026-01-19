import { useEffect, useRef, useState } from "react";
import styles from "./Header.module.css";
import { Link } from "react-router-dom";

export default function Header({ onToggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);

  // This wraps BOTH the burger button + the dropdown menu
  const navShellRef = useRef(null);

  const toggleMenu = () => setIsOpen((p) => !p);
  const closeMenu = () => setIsOpen(false);

  // Close on Escape
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Close when clicking outside (anywhere else on the page)
  useEffect(() => {
    const onPointerDown = (e) => {
      if (!isOpen) return;
      if (navShellRef.current && !navShellRef.current.contains(e.target)) {
        closeMenu();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [isOpen]);

  // Optional: lock body scroll when menu is open (feels nicer on mobile)
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="/" className={styles.brand} aria-label="Home">
          <span className={styles.logoMark} aria-hidden="true">
            ●
          </span>
          <span className={styles.brandText}>Local Business</span>
        </a>

        {/* Desktop nav */}
        <nav className={styles.navDesktop} aria-label="Primary">
          <Link to="/" className={styles.navLink}>
            Home
          </Link>
          <Link to="/services" className={styles.navLink}>
            Services
          </Link>
          {/* <a href="#testimonials" className={styles.navLink}>
            Testimonials
          </a> */}
          <Link to="/about" className={styles.navLink}>
            About
          </Link>
          <a href="#contact" className={styles.navLink}>
            Contact
          </a>
        </nav>

        {/* Actions + Mobile menu shell */}
        <div className={styles.actions} ref={navShellRef}>
          <button
            className={styles.themeBtn}
            onClick={onToggleTheme}
            type="button"
          >
            Switch Theme
          </button>

          <Link className={styles.ctaBtn} to="/#contact">
            Get Quote
          </Link>

          {/* Burger button (toggles open/close) */}
          <button
            className={styles.menuBtn}
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={toggleMenu}
          >
            <span
              className={`${styles.menuIcon} ${
                isOpen ? styles.menuIconOpen : ""
              }`}
              aria-hidden="true"
            />
          </button>

          {/* Dropdown (mobile) */}
          <div
            id="mobile-menu"
            className={`${styles.mobileMenu} ${isOpen ? styles.open : ""}`}
          >
            <div className={styles.mobileInner}>
              <Link to="/" className={styles.mobileLink}>
                Home
              </Link>
              <Link to="/services" className={styles.mobileLink}>
                Services
              </Link>
              {/* <a
                href="#testimonials"
                className={styles.mobileLink}
                onClick={closeMenu}
              >
                Testimonials
              </a> */}
              <Link to="/about" className={styles.mobileLink}>
                About
              </Link>
              <Link to="/#contact" className={styles.mobileLink}>
                Contact
              </Link>

              <div className={styles.mobileDivider} />

              <Link
                to="/#contact"
                className={styles.mobilePrimary}
                href="#contact"
                onClick={closeMenu}
              >
                Get Quote
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Backdrop overlay to close when clicking anywhere else */}
      {isOpen && <div className={styles.backdrop} onClick={closeMenu} />}
    </header>
  );
}
