"use client";

import { useEffect, useRef } from "react";

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    const footer = footerRef.current;
    const updateHeight = () => {
      document.documentElement.style.setProperty("--footer-h", `${footer.offsetHeight}px`);
    };
    const observer = new ResizeObserver(updateHeight);
    observer.observe(footer);
    updateHeight();
    return () => observer.disconnect();
  }, []);

  return (
    <footer className="site-footer" ref={footerRef}>
      <div className="footer-main page-shell">
        <a href="#home" className="footer-brand" aria-label="Back to Ocean Prana home">
          <img src="/images/ocean-prana-logo.png" alt="Ocean Prana" width="1644" height="868" />
        </a>
        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#freediving">Freediving</a>
          <a href="#accommodation">Stay</a>
          <a href="#yoga">Yoga</a>
          <a href="#restaurant">Restaurant</a>
        </nav>
        <div className="footer-social">
          <a href="https://www.instagram.com/oceanpranabali/" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://www.facebook.com/oceanpranabali/" target="_blank" rel="noreferrer">Facebook</a>
        </div>
      </div>
      <div className="footer-base page-shell">
        <span>Jemeluk Bay, Amed, Bali</span>
        <span>© Ocean Prana</span>
      </div>
    </footer>
  );
}
