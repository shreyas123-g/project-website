// src/components/ProductsSection.jsx
import React from "react";

const products = [
  {
    name: "AUTUMN BOUQUET",
    price: "$375",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "COZY ARMCHAIR",
    price: "$945",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "FOREST FAIRY",
    price: "$188",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "LACED DRESS",
    price: "$2,590",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1485921325833-c519f76c4927?auto=format&fit=crop&w=1200&q=80",
  },
];

const ProductsSection = () => {
  return (
    <section className="section section-light products-section">
      <div className="container">
        {/* Heading */}
        <div className="section-intro center">
          <h2 className="section-title">RECOMMENDED PRODUCTS</h2>

          <div className="section-divider">
            <span className="divider-line" />
            <span className="divider-dot" />
            <span className="divider-line" />
          </div>

          <p className="section-subtitle">
            Lorem ipsum dolor sit amet, consectetur gravida nibh vel velit
            auctor aliquet, lorem quis bibendum auci elit consequat ipsutis sem
            miuis sed odio sit amet nibh.
          </p>
        </div>

        {/* Products row – only once */}
        <div className="products-grid">
          {products.map((p, idx) => (
            <article key={idx} className="product-card">
              <img src={p.image} alt={p.name} className="product-image" />

              <h3 className="product-name">{p.name}</h3>
              <p className="product-price">{p.price}</p>
              <p className="product-rating">
                {"★".repeat(Math.round(p.rating))}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
