import Head from 'next/head';

export default function Services() {
  return (
    <>
      <Head>
        <title>Services - Pinnacle Edge Consulting</title>
        <meta name="description" content="Comprehensive service portfolio delivering AI, cloud infrastructure, security, analytics, and strategic consulting." />
      </Head>

      <section className="phero">
        <div className="hero-grid"></div>
        <div className="hero-glow"></div>
        <div className="phero-inner">
          <h1>Enterprise Technology Solutions</h1>
          <p className="sub">Comprehensive service portfolio delivering AI, cloud infrastructure, security, analytics, and strategic consulting. Designed to accelerate digital transformation and drive measurable business impact.</p>
        </div>
      </section>

      <section className="sec sec-surface">
        <h2 style={{marginBottom:'3.5rem'}}>Service Portfolio</h2>
        <div className="svc-grid">
          <div className="svc-card fi">
            <div className="svc-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="1"/>
                <path d="M12 1v6m0 6v6"/>
                <path d="M4.22 4.22l4.24 4.24m3.08 3.08l4.24 4.24"/>
                <path d="M1 12h6m6 0h6"/>
                <path d="M4.22 19.78l4.24-4.24m3.08-3.08l4.24-4.24"/>
              </svg>
            </div>
            <h3>AI Implementation</h3>
            <p>Deploy machine learning models and AI systems that automate complex processes, enhance decision-making, and drive operational excellence.</p>
          </div>
          <div className="svc-card fi">
            <div className="svc-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4c-1.48 0-2.85.43-4.01 1.17l1.46 1.46C10.21 5.23 11.08 5 12 5c3.04 0 5.5 2.46 5.5 5.5v.5H19c2.21 0 4 1.79 4 4 0 2.05-1.53 3.76-3.56 3.97"/>
              </svg>
            </div>
            <h3>Cloud Migration</h3>
            <p>Execute seamless infrastructure transitions to AWS, Azure, or Google Cloud with zero downtime, optimized costs, and enhanced scalability.</p>
          </div>
          <div className="svc-card fi">
            <div className="svc-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
              </svg>
            </div>
            <h3>Security Solutions</h3>
            <p>Implement enterprise-grade cybersecurity frameworks, threat detection, incident response, and regulatory compliance programs.</p>
          </div>
          <div className="svc-card fi">
            <div className="svc-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7"/>
                <rect x="14" y="3" width="7" height="7"/>
                <rect x="14" y="14" width="7" height="7"/>
                <rect x="3" y="14" width="7" height="7"/>
              </svg>
            </div>
            <h3>Data Analytics</h3>
            <p>Transform raw data into actionable insights with advanced analytics, business intelligence, and predictive modeling solutions.</p>
          </div>
          <div className="svc-card fi">
            <div className="svc-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
                <line x1="12" y1="22.08" x2="12" y2="12"/>
              </svg>
            </div>
            <h3>Strategic Consulting</h3>
            <p>Executive advisory services for digital transformation strategy, technology roadmaps, and organizational change management.</p>
          </div>
          <div className="svc-card fi">
            <div className="svc-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
                <polyline points="10 9 9 9 8 9"/>
              </svg>
            </div>
            <h3>DevOps & Automation</h3>
            <p>Streamline development workflows with CI/CD pipelines, infrastructure as code, and automated testing frameworks.</p>
          </div>
        </div>
      </section>
    </>
  );
}