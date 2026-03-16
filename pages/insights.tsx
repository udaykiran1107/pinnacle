import Head from 'next/head';

export default function Insights() {
  return (
    <>
      <Head>
        <title>Insights - Pinnacle Edge Consulting</title>
        <meta name="description" content="Latest insights on enterprise AI, cloud computing, and digital transformation trends." />
      </Head>

      <section className="phero">
        <div className="hero-grid"></div>
        <div className="hero-glow"></div>
        <div className="phero-inner">
          <h1>Industry Insights</h1>
          <p className="sub">Stay ahead of the curve with our latest research, thought leadership, and analysis on enterprise technology trends, AI developments, and digital transformation strategies.</p>
        </div>
      </section>

      <section className="sec sec-surface">
        <h2 style={{marginBottom:'3.5rem'}}>Latest Articles</h2>
        <div className="grid3">
          <div className="blog-card fi">
            <div className="blog-thumb">
              <div className="blog-cat">AI</div>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="1"/>
                <path d="M12 1v6m0 6v6"/>
                <path d="M4.22 4.22l4.24 4.24m3.08 3.08l4.24 4.24"/>
                <path d="M1 12h6m6 0h6"/>
                <path d="M4.22 19.78l4.24-4.24m3.08-3.08l4.24-4.24"/>
              </svg>
            </div>
            <div className="blog-body">
              <div className="blog-meta">March 10, 2026 • 8 min read</div>
              <h3>The Future of Enterprise AI: Trends to Watch in 2026</h3>
              <p>Explore the latest developments in enterprise AI, from generative AI applications to autonomous business processes and their impact on organizational transformation.</p>
              <button className="blog-read">Read More →</button>
            </div>
          </div>

          <div className="blog-card fi">
            <div className="blog-thumb">
              <div className="blog-cat">Cloud</div>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4c-1.48 0-2.85.43-4.01 1.17l1.46 1.46C10.21 5.23 11.08 5 12 5c3.04 0 5.5 2.46 5.5 5.5v.5H19c2.21 0 4 1.79 4 4 0 2.05-1.53 3.76-3.56 3.97"/>
              </svg>
            </div>
            <div className="blog-body">
              <div className="blog-meta">March 8, 2026 • 6 min read</div>
              <h3>Multi-Cloud Strategy: Best Practices for Enterprise Success</h3>
              <p>Learn how to implement effective multi-cloud strategies that optimize costs, improve resilience, and avoid vendor lock-in while maintaining security and compliance.</p>
              <button className="blog-read">Read More →</button>
            </div>
          </div>

          <div className="blog-card fi">
            <div className="blog-thumb">
              <div className="blog-cat">Security</div>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
              </svg>
            </div>
            <div className="blog-body">
              <div className="blog-meta">March 5, 2026 • 10 min read</div>
              <h3>Zero Trust Architecture: Implementation Guide for Enterprises</h3>
              <p>A comprehensive guide to implementing zero trust security frameworks, including practical steps, common challenges, and measurable success metrics.</p>
              <button className="blog-read">Read More →</button>
            </div>
          </div>

          <div className="blog-card fi">
            <div className="blog-thumb">
              <div className="blog-cat">Analytics</div>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 3v18h18"/>
                <path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3"/>
              </svg>
            </div>
            <div className="blog-body">
              <div className="blog-meta">March 3, 2026 • 7 min read</div>
              <h3>Real-Time Analytics: Transforming Decision Making</h3>
              <p>Discover how real-time analytics platforms are enabling faster decision-making and improved business outcomes across various industries.</p>
              <button className="blog-read">Read More →</button>
            </div>
          </div>

          <div className="blog-card fi">
            <div className="blog-thumb">
              <div className="blog-cat">Strategy</div>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            </div>
            <div className="blog-body">
              <div className="blog-meta">March 1, 2026 • 12 min read</div>
              <h3>Digital Transformation ROI: Measuring Success</h3>
              <p>Learn how to define, measure, and optimize the return on investment for digital transformation initiatives with proven frameworks and metrics.</p>
              <button className="blog-read">Read More →</button>
            </div>
          </div>

          <div className="blog-card fi">
            <div className="blog-thumb">
              <div className="blog-cat">Innovation</div>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5"/>
                <line x1="12" y1="1" x2="12" y2="3"/>
                <line x1="12" y1="21" x2="12" y2="23"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                <line x1="1" y1="12" x2="3" y2="12"/>
                <line x1="21" y1="12" x2="23" y2="12"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
            </div>
            <div className="blog-body">
              <div className="blog-meta">February 28, 2026 • 9 min read</div>
              <h3>Emerging Technologies: What Enterprises Need to Know</h3>
              <p>Stay informed about breakthrough technologies including quantum computing, edge AI, and blockchain applications for enterprise use cases.</p>
              <button className="blog-read">Read More →</button>
            </div>
          </div>
        </div>

        <div className="nl-box">
          <h3>Stay Updated</h3>
          <p>Subscribe to our newsletter for the latest insights on enterprise technology, AI developments, and digital transformation strategies.</p>
          <div className="nl-form">
            <input type="email" placeholder="Enter your business email" />
            <button className="btn">Subscribe</button>
          </div>
        </div>
      </section>
    </>
  );
}