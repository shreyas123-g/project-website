// src/components/BlogSection.jsx
import React from "react";

const posts = [
  {
    category: "Fashion",
    date: "January 24, 2016",
    title: "CONNECT YOUR WORLDS",
    excerpt:
      "Proin gravida nibh vel veliauctor aliquenean sollicitudiem quis bibendum auctor, nisi elit consequat ipsutis sem...",
    image:
      "https://images.unsplash.com/photo-1450297166380-cabe503887e5?auto=format&fit=crop&w=1200&q=80",
  },
  {
    category: "Decoration",
    date: "February 24, 2016",
    title: "CHOOSE YOUR STYLE",
    excerpt:
      "Proin gravida nibh vel veliauctor aliquenean sollicitudiem quis bibendum auctor, nisi elit consequat ipsutis sem...",
    image:
      "https://images.unsplash.com/photo-1460881680858-30d872d5b530?auto=format&fit=crop&w=1200&q=80",
  },
  {
    category: "Design",
    date: "March 24, 2016",
    title: "WEDDING LISTS",
    excerpt:
      "Proin gravida nibh vel veliauctor aliquenean sollicitudiem quis bibendum auctor, nisi elit consequat ipsutis sem...",
    image:
      "https://images.unsplash.com/photo-1470259078422-826894b933aa?auto=format&fit=crop&w=1200&q=80",
  },
];

const BlogSection = () => {
  return (
    <section className="section section-light blog-section">
      <div className="container">
        {/* Top heading area */}
        <div className="section-intro center blog-section-header">
          <h2 className="section-title">WE&apos;RE SHARING EVERYTHING</h2>

          <div className="section-divider">
            <span className="divider-line" />
            <span className="divider-dot" />
            <span className="divider-line" />
          </div>

          <p className="section-subtitle blog-section-subtitle">
            Lorem ipsum dolor sit amet, consectetur a gravida nibhumus vel velit
            auctor aliquet aenean sollicitudin lorem.
          </p>
        </div>

        {/* Cards */}
        <div className="blog-grid blog-grid--three">
          {posts.map((post, idx) => (
            <article key={idx} className="blog-card fade-in-up">
              <div className="blog-card-image image-zoom">
                <div className="image-zoom-inner">
                  <img src={post.image} alt={post.title} />
                </div>
              </div>

              <div className="blog-card-body">
                <h3 className="blog-card-title">{post.title}</h3>
                <p className="blog-card-excerpt">{post.excerpt}</p>

                <div className="blog-card-meta">
                  <span className="blog-card-category">
                    ♦ {post.category}
                  </span>
                  <span className="blog-card-date">{post.date}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
