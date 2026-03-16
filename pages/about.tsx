import Head from 'next/head';

export default function About() {
  return (
    <>
      <Head>
        <title>About - Pinnacle Edge Consulting</title>
        <meta name="description" content="Learn about our team of enterprise technology experts and our mission to drive digital transformation." />
      </Head>

      <section className="phero">
        <div className="hero-grid"></div>
        <div className="hero-glow"></div>
        <div className="phero-inner">
          <h1>About Pinnacle Edge</h1>
          <p className="sub">We are a team of enterprise technology experts dedicated to helping organizations harness the power of AI, cloud computing, and digital transformation to achieve unprecedented growth and efficiency.</p>
        </div>
      </section>

      <section className="sec sec-surface">
        <div style={{maxWidth:'800px', margin:'0 auto', textAlign:'center'}}>
          <h2 style={{marginBottom:'2rem'}}>Our Mission</h2>
          <p className="sub" style={{fontSize:'1.1rem', marginBottom:'3rem'}}>To empower enterprises with cutting-edge technology solutions that drive measurable business transformation, enhance operational efficiency, and create sustainable competitive advantages in the digital economy.</p>
        </div>

        <div className="grid2" style={{marginTop:'4rem'}}>
          <div className="vcard fi">
            <h3>Innovation First</h3>
            <p>We stay at the forefront of emerging technologies, ensuring our clients benefit from the latest advancements in AI, cloud computing, and enterprise software solutions.</p>
          </div>
          <div className="vcard fi">
            <h3>Results Driven</h3>
            <p>Every engagement is measured by tangible business outcomes. We focus on delivering quantifiable value that directly impacts your bottom line and operational efficiency.</p>
          </div>
          <div className="vcard fi">
            <h3>Partnership Approach</h3>
            <p>We work as an extension of your team, providing ongoing support, training, and strategic guidance to ensure long-term success and technology adoption.</p>
          </div>
          <div className="vcard fi">
            <h3>Enterprise Scale</h3>
            <p>Our solutions are designed for enterprise-grade requirements, with robust security, compliance, and scalability built into every implementation.</p>
          </div>
        </div>
      </section>

      <section className="sec sec-bg">
        <h2 style={{textAlign:'center', marginBottom:'3.5rem'}}>Leadership Team</h2>
        <div className="grid3">
          <div className="leader-card fi">
            <div className="leader-photo">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </div>
            <div className="leader-body">
              <h3>Michael Chen</h3>
              <span className="leader-title">Chief Executive Officer</span>
              <p className="leader-bio">Former VP of Engineering at Google Cloud with 15+ years leading enterprise AI initiatives. Expert in scaling technology organizations and driving digital transformation at Fortune 500 companies.</p>
              <div className="cred-wrap">
                <span className="cred">Stanford MBA</span>
                <span className="cred">Google Cloud</span>
                <span className="cred">AI/ML Expert</span>
              </div>
            </div>
          </div>
          <div className="leader-card fi">
            <div className="leader-photo">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </div>
            <div className="leader-body">
              <h3>Sarah Rodriguez</h3>
              <span className="leader-title">Chief Technology Officer</span>
              <p className="leader-bio">Former Principal Architect at Microsoft Azure, specializing in enterprise cloud migrations and security frameworks. Led technology transformations for 200+ enterprise clients.</p>
              <div className="cred-wrap">
                <span className="cred">MIT CS</span>
                <span className="cred">Microsoft Azure</span>
                <span className="cred">Cloud Security</span>
              </div>
            </div>
          </div>
          <div className="leader-card fi">
            <div className="leader-photo">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </div>
            <div className="leader-body">
              <h3>David Kim</h3>
              <span className="leader-title">Chief Strategy Officer</span>
              <p className="leader-bio">Former McKinsey Partner with expertise in digital strategy and organizational transformation. Advised C-suite executives at 100+ Fortune 1000 companies on technology adoption.</p>
              <div className="cred-wrap">
                <span className="cred">Harvard MBA</span>
                <span className="cred">McKinsey</span>
                <span className="cred">Strategy</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}