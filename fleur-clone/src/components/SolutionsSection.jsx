// src/components/SolutionsSection.jsx
import React from "react";

const SolutionsSection = () => {
  return (
    <section className="section section-light solutions-section">
      <div className="container">

        {/* Heading */}
        <div className="section-intro center">
          <h2 className="section-title">SIMPLE AND CLEAN SOLUTIONS</h2>

          <div className="section-divider">
            <span className="divider-line" />
            <span className="divider-dot" />
            <span className="divider-line" />
          </div>

          <p className="section-subtitle">
            Lorem ipsum dolor sit amet, consectetur gravida nibh vel velit
            auctor aliquet, aenean sollicitudin, lorem quis bibendum auci elit
            consequat ipsutis sem miuis sed odio sit amet nibh.
          </p>
        </div>

        {/* 3 Floating Tablet Images */}
        <div className="solutions-stage">

          {/* Background decorative branches */}
          <img
            className="solutions-branch solutions-branch-left"
            src="https://images.unsplash.com/photo-1458571037713-913d8b481dc6?auto=format&fit=crop&w=1200&q=80"
            alt=""
          />
          <img
            className="solutions-branch solutions-branch-right"
            src="https://images.unsplash.com/photo-1458571037713-913d8b481dc6?auto=format&fit=crop&w=1200&q=80"
            alt=""
          />

          {/* LEFT device */}
          {/* LEFT device */}
<div className="device-frame device-frame-left">
  <img
    src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=80"
    alt="Left"
  />
</div>

{/* CENTER device — LARGEST */}
<div className="device-frame device-frame-center">
  <img
    src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=80"
    alt="Center"
  />
</div>

{/* RIGHT device */}
<div className="device-frame device-frame-right">
  <img
    src="https://images.unsplash.com/photo-1499955085172-a104c9463ece?auto=format&fit=crop&w=1000&q=80"
    alt="Right"
  />
</div>


          {/* CENTER device — LARGEST */}
          <div className="device-frame device-frame-center">
            <img
              src="https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=1200&q=80"
              alt="Center"
            />
          </div>

          {/* RIGHT device */}
          <div className="device-frame device-frame-right">
            <img
              src="https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1000&q=80"
              alt="Right"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default SolutionsSection;
