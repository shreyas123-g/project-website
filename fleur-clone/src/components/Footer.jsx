// src/components/Footer.jsx
import React from "react";

const Footer = () => {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="site-footer section-dark">
      {/* TOP PART */}
      <div className="container footer-top">
        <div className="footer-cols">
          {/* ABOUT + NEWSLETTER */}
          <div className="footer-col">
            <h4 className="footer-heading">ABOUT US</h4>
            <p className="footer-text">
              Lorem ipsum dolor sit amet, nam ut vero scribentur, mel veritus
              omnesque ei. Mutat labores mea ex, mei cu option indoctum, sumo
              errem partiendo ex cum.
            </p>

            <div className="footer-newsletter-block">
              <h4 className="footer-heading newsletter-heading">
                SUBSCRIBE TO OUR NEWSLETTER
              </h4>

              <div className="footer-newsletter">
                <input
                  type="email"
                  className="footer-input"
                  placeholder="Enter Your Email*"
                />
                <button
                  className="footer-send-btn"
                  type="button"
                  aria-label="Send email"
                >
                  <span className="paper-plane">✈</span>
                </button>
              </div>
            </div>
          </div>

          {/* LATEST TWEETS */}
          <div className="footer-col">
            <h4 className="footer-heading">LATEST TWEETS</h4>
            <p className="footer-text footer-text-muted">
              Couldn't connect with Twitter
            </p>
          </div>

          {/* INSTAGRAM */}
          <div className="footer-col">
            <h4 className="footer-heading">INSTAGRAM</h4>
            <p className="footer-text footer-text-muted">
              Instagram feed coming soon.
            </p>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          {/* fleur logo */}
          <div className="footer-brand">
            fleur<span className="footer-brand-mark">~</span>
          </div>

          {/* nav links */}
          <nav className="footer-nav">
            <a href="#home">HOME</a>
            <a href="#about">ABOUT</a>
            <a href="#portfolio">PORTFOLIO</a>
            <a href="#blog">BLOG</a>
            <a href="#contact">CONTACT</a>
          </nav>

          {/* copyright */}
          <div className="footer-copy">
            © 2017 Qode Interactive, All Rights Reserved
          </div>
        </div>

        {/* back to top square */}
        <button
          type="button"
          className="footer-back-to-top"
          onClick={handleBackToTop}
          aria-label="Back to top"
        >
          <span className="back-to-top-arrow">⌃</span>
        </button>
      </div>
    </footer>
  );
};

export default Footer;
