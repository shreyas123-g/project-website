// src/components/IconFeatures.jsx
import React from "react";

const features = [
  {
    icon: (
      <svg width="56" height="56" viewBox="0 0 64 64" fill="none" stroke="#4b4656" strokeWidth="2.5">
        <circle cx="32" cy="28" r="14" />
        <line x1="32" y1="42" x2="32" y2="52" />
        <line x1="24" y1="52" x2="40" y2="52" />
      </svg>
    ),
    title: "DISCOVER WHAT’S POSSIBLE",
    text: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean sollicitudin, lorem quis bibendum auci elit consequat ipsutis.",
  },
  {
    icon: (
      <svg width="56" height="56" viewBox="0 0 64 64" fill="none" stroke="#4b4656" strokeWidth="2.5">
        <polygon points="12,34 52,14 34,52 28,36 12,34" />
      </svg>
    ),
    title: "PEOPLE REALLY MATTER",
    text: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean sollicitudin, lorem quis bibendum auci elit consequat ipsutis.",
  },
  {
    icon: (
      <svg width="56" height="56" viewBox="0 0 64 64" fill="none" stroke="#4b4656" strokeWidth="2.5">
        <path d="M32 50s-18-10-18-24a10 10 0 0 1 18-6 10 10 0 0 1 18 6c0 14-18 24-18 24z" />
      </svg>
    ),
    title: "HAVING A PLAN FEELS GOOD",
    text: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean sollicitudin, lorem quis bibendum auci elit consequat ipsutis.",
  },
];

const IconFeatures = () => {
  return (
    <section className="section section-light">
      <div className="container">

        <div className="icon-features-grid">
          {features.map((f, idx) => (
            <div key={idx} className="icon-feature fade-in-up" style={{ textAlign: "center" }}>
              <div className="icon-wrapper">{f.icon}</div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-text">{f.text}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default IconFeatures;
