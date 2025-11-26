// src/components/PortfolioSection.jsx
import React from "react";

const projects = [
  // Row 1 — 4 images
  {
    image:
      "https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0?auto=format&fit=crop&w=1200&q=80",
  },
  {
    image:
      "https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    image:
      "https://images.unsplash.com/photo-1542037104857-ffbb0b9155fb?auto=format&fit=crop&w=1200&q=80",
  },
  {
    image:
      "https://images.unsplash.com/photo-1480779735619-f73b30fdc062?auto=format&fit=crop&w=1200&q=80",
  },

  // Row 2 — 4 images
  {
    image:
      "https://images.unsplash.com/photo-1511174511562-5f7f18b874f8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80",
  },
  {
    image:
      "https://images.unsplash.com/photo-1478144592103-25e218a04891?auto=format&fit=crop&w=1200&q=80",
  },
];

const PortfolioSection = () => {
  return (
    <section
  className="portfolio-section"
  style={{
    backgroundImage: "https://images.unsplash.com/photo-1470259078422-826894b933aa?auto=format&fit=crop&w=1200&q=80",
    backgroundSize: "cover",
    backgroundRepeat: "repeat",
    backgroundPosition: "top center",
  }}
>


    
      <div className="container">
        {/* Title */}
        <div className="section-intro center portfolio-header">
          <h2 className="section-title">OUR AMAZING WORK</h2>

          <div className="section-divider">
            <span className="divider-line"></span>
            <span className="divider-dot"></span>
            <span className="divider-line"></span>
          </div>

          <p className="portfolio-subtitle">
            Lorem ipsum dolor sit amet, consectetur gravida nibh vel velit auctor
            aliquet. Aenean sollicitudin lorem quis bibendum auci elit consequat
            ipsutis sem miuis sed odio sit amet nibh.
          </p>
        </div>

        {/* Filters */}
        <div className="portfolio-filters">
          <button className="filter-btn active">ALL</button>
          <button className="filter-btn">ARTISTIC</button>
          <button className="filter-btn">MODERN</button>
          <button className="filter-btn">PHOTOGRAPHY</button>
          <button className="filter-btn">PRINT</button>
        </div>

        {/* Grid */}
        <div
          className="portfolio-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "22px",
            marginTop: "40px",
          }}
        >
          {projects.map((p, idx) => (
            <div key={idx} className="portfolio-card">
              <img
                src={p.image}
                alt=""
                className="portfolio-img"
                style={{
                  width: "100%",
                  height: "360px",
                  objectFit: "cover",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
