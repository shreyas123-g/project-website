// src/components/StatsSection.jsx
import React from "react";

const stats = [
  { icon: "☆", value: 168, label: "Design" },
  { icon: "✈", value: 2590, label: "Marketing" },
  { icon: "♡", value: 347, label: "Development" },
  { icon: "♤", value: 191, label: "User Experience" },
];

const StatsSection = () => {
  return (
    <section className="section stats-counter-section">
      <div className="container">
        <div className="stats-counter-grid">
          {stats.map((s, i) => (
            <div className="stats-counter-item" key={i}>
              <div className="stats-icon">{s.icon}</div>
              <div className="stats-number">{s.value}</div>
              <div className="stats-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
