// src/components/HeroSlider.jsx
import React, { useEffect, useState, useRef } from "react";

const slides = [
  {
    title: "Style & Grace",
    subtitle: "Create an elegant wedding experience online.",
    image:
      "https://fleur.qodeinteractive.com/wp-content/uploads/2016/05/port2-img-1-650x650.jpg",
  },
  {
    title: "Designed With Care",
    subtitle:
      "Soft tones, subtle motion and a layout crafted for special moments.",
    image:
      "https://fleur.qodeinteractive.com/wp-content/uploads/2016/05/port2-img-2-650x650.jpg",
  },
  {
    title: "Simply Charming",
    subtitle: "Beautiful sections and layouts for events and celebrations.",
    image:
      "https://fleur.qodeinteractive.com/wp-content/uploads/2016/05/port2-img-3-650x650.jpg",
  },
];

const HeroSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const timerRef = useRef(null);
  const AUTOPLAY_MS = 2000;

  useEffect(() => {
    const start = () => {
      clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % slides.length);
      }, AUTOPLAY_MS);
    };

    start();
    return () => clearInterval(timerRef.current);
  }, []);

  const resetAutoplay = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, AUTOPLAY_MS);
  };

  const prev = () => {
    setActiveIndex((i) => (i - 1 + slides.length) % slides.length);
    resetAutoplay();
  };

  const next = () => {
    setActiveIndex((i) => (i + 1) % slides.length);
    resetAutoplay();
  };

  // Touch / swipe support
  const touchStartX = useRef(null);
  const touchDeltaX = useRef(0);
  const SWIPE_THRESHOLD = 40;

  const handleTouchStart = (e) => {
    touchDeltaX.current = 0;
    const t = e.touches ? e.touches[0] : e;
    touchStartX.current = t.clientX;
  };

  const handleTouchMove = (e) => {
    if (touchStartX.current == null) return;
    const t = e.touches ? e.touches[0] : e;
    touchDeltaX.current = t.clientX - touchStartX.current;
  };

  const handleTouchEnd = () => {
    const dx = touchDeltaX.current;
    if (Math.abs(dx) > SWIPE_THRESHOLD) {
      if (dx < 0) {
        next();
      } else {
        prev();
      }
    }
    touchStartX.current = null;
    touchDeltaX.current = 0;
  };

  return (
    <section
      className="hero"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="hero-overlay" />
      <div className="hero-slides">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`hero-slide ${
              index === activeIndex ? "hero-slide--active" : ""
            }`}
            style={{
              backgroundImage: `linear-gradient(rgba(0,0,0,0.28), rgba(0,0,0,0.28)), url(${slide.image})`,
            }}
          >
            <div className="container hero-content">
              <p className="hero-overline">Weddings & Celebrations</p>
              <h1 className="hero-title">{slide.title}</h1>
              <p className="hero-subtitle">{slide.subtitle}</p>

              {/* THREE HERO BUTTONS */}
              <div className="hero-buttons">
                
                <button className="hero-btn hero-btn-outline">
                  Purchase
                </button>
                
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Left / Right controls with fraction */}
      <div className="hero-nav hero-nav-left">
        <button
          aria-label="Previous slide"
          className="hero-arrow"
          onClick={prev}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15 18L9 12L15 6"
              stroke="white"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <div className="hero-fraction">
          {activeIndex + 1}
          <span>/</span>
          {slides.length}
        </div>
      </div>

      <div className="hero-nav hero-nav-right">
        <button aria-label="Next slide" className="hero-arrow" onClick={next}>
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9 18L15 12L9 6"
              stroke="white"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <div className="hero-fraction">
          {activeIndex + 1}
          <span>/</span>
          {slides.length}
        </div>
      </div>

      {/* right-side round + cart buttons */}
      <div className="hero-side-buttons">
        <button className="hsb-item hsb-info">
          <span className="dot"></span>
        </button>

        <button className="hsb-item hsb-cart">
          <span className="cart-icon">🛒</span>
        </button>
      </div>
    </section>
  );
};

export default HeroSlider;
