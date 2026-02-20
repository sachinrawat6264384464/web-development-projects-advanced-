import { useEffect } from "react";
import Typed from "typed.js";

export default function Hero() {
  useEffect(() => {
    const typed = new Typed(".typed-text", {
      strings: ["ATTEMPT <> INNOVATE <> SUCCEED",],
      typeSpeed: 90,
      backSpeed: 60,
      backDelay: 1200,
      smartBackspace: true,
      loop: true,
      showCursor: true,
      cursorChar: "|",
    });

    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <div className="hero">
      <div className="hero-overlay"></div>

      <main className="hero-content">
        <h1 className="hero-title-hindi">प्रयत्न 3.0</h1>
        <h2 className="hero-title-english">36 Hours Hackathon!</h2>

        <p className="hero-tagline">
          <span className="typed-text"></span>
        </p>

        <div className="hero-buttons">
          <a href="#" className="btn btn-primary">
            Register Now
          </a>
          <a href="#" className="btn btn-secondary">
            Join Discord
          </a>
        </div>
      </main>
    </div>
  );
}
