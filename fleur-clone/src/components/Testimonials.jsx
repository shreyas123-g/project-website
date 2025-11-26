// src/components/Testimonials.jsx
import React, { useState, useEffect } from "react";

const testimonials = [
  {
    quote:
      "Lorem ipsum dolor sit amet, consectetur gravida nibh vel velit auctor aliquet. Aenean sollicitudin, lorem quis bibendum auci elit consequat ipsutis sem nibhid elits sed odio sit amet nibh vulputate cursus a sit amet maorbi accumsan ipsum velit. Nam nec tellus a odio tincidunt auctor a ornare odio.",
    name: "NICOLE BURKE",
    role: "Google Analytics",
  },
  {
    quote:
      "Nam nec tellus a odio tincidunt auctor a ornare odio. Lorem ipsum dolor sit amet, consectetur gravida nibh vel velit auctor aliquet. Aenean sollicitudin, lorem quis bibendum auci elit consequat ipsutis sem nibhid elits sed odio sit amet nibh vulputate cursus a sit amet maorbi accumsan ipsum velit.",
    name: "DANIEL MITCHELL",
    role: "Google Analytics",
  },
  {
    quote:
      "Lorem ipsum dolor sit amet, consectetur gravida nibh vel velit auctor aliquet. Aenean sollicitudin, lorem quis bibendum auci elit consequat ipsutis sem nibhid elits sed odio sit amet nibh vulputate cursus a sit amet maorbi accumsan ipsum velit.",
    name: "RAYMOND MYERS",
    role: "Pingdom",
  },
];

const Testimonials = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setActive((prev) => (prev + 1) % testimonials.length),
      6000
    );
    return () => clearInterval(id);
  }, []);

  return (
    <section
      className="testimonials-section"
      style={{
        backgroundImage:
          'url("https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1600&q=80")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="container">

        {/* Heading */}
        <div className="testimonials-header">
          <h2 className="testimonials-title">TESTIMONIALS</h2>

          <div className="testimonials-divider">
            <span className="divider-line"></span>
            <span className="divider-dot"></span>
            <span className="divider-line"></span>
          </div>
        </div>

        {/* Slider */}
        <div className="testimonials-wrapper">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className={`testimonial-slide ${
                idx === active ? "active" : ""
              }`}
            >
              <p className="testimonial-quote">“{t.quote}“</p>
              <p className="testimonial-name">{t.name}</p>
              <p className="testimonial-role">{t.role}</p>

              {/* ⬇ Dots moved here under Google Analytics */}
              <div className="testimonial-dots">
                {testimonials.map((_, dotIdx) => (
                  <button
                    key={dotIdx}
                    className={`testimonial-dot ${
                      dotIdx === active ? "active" : ""
                    }`}
                    onClick={() => setActive(dotIdx)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
