import React from "react";

const clientLogos = [
  {
    alt: "Floral Studio",
    src: "https://i.imgur.com/3COsG5F.png",
  },
  {
    alt: "Nature Leaves",
    src: "https://i.imgur.com/x0xJXzF.png",
  },
  {
    alt: "Vintage Bloom",
    src: "https://i.imgur.com/ozPHmU9.png",
  },
  {
    alt: "Wildflower Shop",
    src: "https://i.imgur.com/3bsSPmT.png",
  },
  {
    alt: "Lavender Garden",
    src: "https://i.imgur.com/xiJq5Ej.png",
  },
];


const ClientsSection = () => {
  return (
    <section className="clients-section">
      <div className="container">
        {/* Heading */}
        <div className="section-intro center">
          <h2 className="section-title">OUR CLIENTS</h2>

          <div className="section-divider">
            <span className="divider-line" />
            <span className="divider-dot" />
            <span className="divider-line" />
          </div>

          <p className="section-subtitle">
            Lorem ipsum dolor sit amet, consectetur gravida nibh vel velit auctor
            aliquet. Aenean sollicitudin, lorem quis bibendum auci elit, consequat
            ipsutis sem nibh sed odio sit amet nibh.
          </p>
        </div>

        {/* Logos row */}
        <div className="clients-row">
          {clientLogos.map((logo, idx) => (
            <div key={idx} className="client-logo">
              <img src={logo.src} alt={logo.alt} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
