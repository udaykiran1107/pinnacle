import Head from 'next/head';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <Head>
        <title>Pinnacle Edge Consulting – Enterprise AI Solutions</title>
        <meta name="description" content="Enterprise technology consulting delivering AI, cloud, and strategic solutions for digital transformation at scale." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <section className="hero sec-bg">
        <div className="hero-grid"></div>
        <div className="hero-glow"></div>
        <div className="hero-content">
          <div className="hero-tag">Enterprise Solutions</div>
          <h1>Enterprise AI Systems Built to <em>Perform</em></h1>
          <p className="sub">Pinnacle Edge delivers cutting-edge AI, cloud, and consulting solutions to drive measurable business transformation. Trusted by 500+ enterprises worldwide.</p>
          <div className="hero-btns">
            <Link href="/services" className="btn">Explore Services</Link>
            <Link href="/contact" className="btn-g">Schedule Consultation</Link>
          </div>
          <div className="hero-stats">
            <div>
              <div className="stat-n">500+</div>
              <div className="stat-l">Enterprise Clients</div>
            </div>
            <div>
              <div className="stat-n">$2B+</div>
              <div className="stat-l">Value Generated</div>
            </div>
            <div>
              <div className="stat-n">99.9%</div>
              <div className="stat-l">Uptime SLA</div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec-surface">
        <h2 style={{textAlign:'center', marginBottom:'3.5rem'}}>Core Capabilities</h2>
        <div className="grid3">
          <div className="vcard fi">
            <span className="vicon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="1"/>
                <path d="M12 1v6m0 6v6"/>
                <path d="M4.22 4.22l4.24 4.24m3.08 3.08l4.24 4.24"/>
                <path d="M1 12h6m6 0h6"/>
                <path d="M4.22 19.78l4.24-4.24m3.08-3.08l4.24-4.24"/>
              </svg>
            </span>
            <h3>Artificial Intelligence</h3>
            <p>Design and deploy enterprise AI solutions including machine learning models, natural language processing, and computer vision to automate complex workflows and enhance decision-making capabilities across your organization.</p>
          </div>
          <div className="vcard fi">
            <span className="vicon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4c-1.48 0-2.85.43-4.01 1.17l1.46 1.46C10.21 5.23 11.08 5 12 5c3.04 0 5.5 2.46 5.5 5.5v.5H19c2.21 0 4 1.79 4 4 0 2.05-1.53 3.76-3.56 3.97"/>
              </svg>
            </span>
            <h3>Cloud Solutions</h3>
            <p>Architect and migrate to enterprise-grade cloud infrastructure on AWS, Microsoft Azure, or Google Cloud with optimized cost structures, enhanced scalability, and 99.99% availability guarantees.</p>
          </div>
          <div className="vcard fi">
            <span className="vicon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
              </svg>
            </span>
            <h3>Security & Compliance</h3>
            <p>Establish comprehensive cybersecurity strategies, threat intelligence programs, and regulatory compliance frameworks safeguarding enterprise data, infrastructure, and business continuity against evolving security threats.</p>
          </div>
        </div>
      </section>

      <section className="sec sec-bg">
        <div style={{maxWidth:'600px', margin:'0 auto', textAlign:'center'}}>
          <h2 style={{marginBottom:'1rem'}}>Why Choose Pinnacle Edge</h2>
          <p className="sub" style={{marginLeft:'auto', marginRight:'auto'}}>Industry-leading expertise combined with cutting-edge methodologies delivers measurable transformation. Partnered with Fortune 500 companies across technology, finance, healthcare, and enterprise sectors.</p>
        </div>
        <div className="grid2" style={{marginTop:'3.5rem'}}>
          <div className="vcard fi">
            <h3>Expert Leadership</h3>
            <p>C-suite executives from Fortune 500 technology companies bring proven strategies and deep industry knowledge to every engagement.</p>
          </div>
          <div className="vcard fi">
            <h3>Proven Results</h3>
            <p>Delivered 500+ transformations generating $2B+ in measurable client value with average ROI improvements of 240%.</p>
          </div>
          <div className="vcard fi">
            <h3>Technology Excellence</h3>
            <p>Deep partnerships with AWS, Google Cloud, and Microsoft Azure ensure access to cutting-edge platforms and preferred pricing.</p>
          </div>
          <div className="vcard fi">
            <h3>24/7 Support</h3>
            <p>Dedicated global support teams ensure optimal system performance, rapid incident response, and continuous optimization.</p>
          </div>
        </div>
      </section>
    </>
  );
}