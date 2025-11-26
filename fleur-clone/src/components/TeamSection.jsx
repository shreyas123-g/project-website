// src/components/TeamSection.jsx
import React from "react";

const team = [
  {
    name: "CYNTHIA FOWLER",
    role: "Senior Designer",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "CYNTHIA FOWLER",
    role: "Marketing Manager",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    name: "CYNTHIA FOWLER",
    role: "PR Manager",
    image: "https://randomuser.me/api/portraits/women/47.jpg",
  },
];

const TeamSection = () => {
  return (
    <section
      className="team-section"
      style={{
        backgroundImage:
          // soft lavender overlay + face background similar to screenshot
          'linear-gradient(rgba(235,228,238,0.96), rgba(235,228,238,0.96)), url("https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=1600&q=80")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="container team-wrapper">
        {/* Heading */}
        <h2 className="section-title team-title">OUR AMAZING TEAM</h2>

        <div className="section-divider">
          <span className="divider-line"></span>
          <span className="divider-dot"></span>
          <span className="divider-line"></span>
        </div>

        <p className="team-subtitle">
          Lorem ipsum dolor sit amet, consectetur gravida nibh vel velit auctor
          aliquet, aenean sollicitudin, lorem quis bibendum auci elit
          consequat ipsutis sem nibh sed odio sit amet nibh.
        </p>

        {/* Team cards */}
        <div className="team-grid">
          {team.map((t, i) => (
            <div key={i} className="team-card">
              <img src={t.image} alt={t.name} className="team-photo" />

              <h3 className="team-name">{t.name}</h3>
              <p className="team-role">{t.role}</p>

              <p className="team-desc">
                “Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                diam nonummy nibh euismod tincidunt ut laoreet dolore magna
                aliquam erat volutpat.”
              </p>

              <div className="team-social">
                {/* simple text icons so you don’t need any icon library */}
                <span></span>
                <span>f</span>
                <span>i</span>
                <span>in</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
