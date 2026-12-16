import React from 'react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mr-footer">
      <div className="container mr-footer-inner">
        <a href="#hero" className="mr-footer-shield" aria-label="Back to top">
          <span className="footer-shield-box">
            <strong>AT</strong>
          </span>
        </a>

        <div className="mr-footer-center">
          <div className="mr-footer-brand-line">AT // AGUSTINA TAELYNN</div>
          <div className="mr-footer-links">
            <a href="#about">OPERATIVE</a>
            <a href="#missions">MISSIONS</a>
            <a href="#arsenal">ARSENAL</a>
            <a href="#lookbook">LOOKBOOK</a>
            <a href="#transmit">TRANSMIT</a>
          </div>
          <p className="mr-footer-copy">
            &copy; 2026 AGUSTINA TAELYNN. ALL RIGHTS RESERVED. CRAFTED FOR HIGH-STAKES DIGITAL EMPIRES.
          </p>
        </div>

        <div className="mr-footer-right">
          <button
            type="button"
            className="footer-extract-btn"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
          >
            &uarr; EXTRACT TO TOP
          </button>

          <div className="esrb-badge" aria-label="A+ Rated Creative">
            <div className="esrb-top">
              <strong>A+</strong>
              <span>
                RATED
                <br />
                CREATIVE
              </span>
            </div>
            <div className="esrb-bar">HIGH-OCTANE WORK</div>
          </div>
        </div>
      </div>

      <div className="mr-gold-ticker">
        <span>MISSION ACCOMPLISHED // JOIN THE CREW // AVAILABLE FOR Q1–Q2 CONTRACTS</span>
      </div>
    </footer>
  );
}
