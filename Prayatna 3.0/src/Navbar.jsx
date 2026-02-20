import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="top-bar">
        <div className="nav-pill">

          <nav className="nav-links">
            <a href="#">Home</a>
            <a href="#about">About</a>
            <a href="#">Sponsors</a>
            <a href="#">Prizes</a>
            <a href="#">Timeline</a>
            <a href="#">Tracks</a>
            <a href="#">Brochure</a>
            <a href="#">FAQ's</a>
          </nav>

          <button
            className="hamburger"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

        </div>
      </header>

      <div className={`mobile-menu ${open ? "open" : ""}`}>
        <button className="close-menu" onClick={() => setOpen(false)}>✕</button>

        <a href="#" onClick={() => setOpen(false)}>Home</a>
        <a href="#about" onClick={() => setOpen(false)}>About</a>
        <a href="#" onClick={() => setOpen(false)}>Sponsors</a>
        <a href="#" onClick={() => setOpen(false)}>Prizes</a>
        <a href="#" onClick={() => setOpen(false)}>Timeline</a>
        <a href="#" onClick={() => setOpen(false)}>Tracks</a>
        <a href="#" onClick={() => setOpen(false)}>Brochure</a>
        <a href="#" onClick={() => setOpen(false)}>FAQ's</a>
      </div>
    </>
  );
}
