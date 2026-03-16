import Head from 'next/head';

export default function Careers() {
  return (
    <>
      <Head>
        <title>Careers - Pinnacle Edge Consulting</title>
        <meta name="description" content="Join our team of enterprise technology experts and help drive digital transformation for Fortune 500 companies." />
      </Head>

      <section className="phero">
        <div className="hero-grid"></div>
        <div className="hero-glow"></div>
        <div className="phero-inner">
          <h1>Join Our Team</h1>
          <p className="sub">Be part of a dynamic team that's shaping the future of enterprise technology. Work with cutting-edge AI, cloud platforms, and help Fortune 500 companies achieve digital transformation.</p>
        </div>
      </section>

      <section className="sec sec-surface">
        <h2 style={{marginBottom:'3.5rem'}}>Why Work at Pinnacle Edge</h2>
        <div className="grid4">
          <div className="perk-card fi">
            <div className="perk-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="1" x2="12" y2="23"/>
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
              </svg>
            </div>
            <h4>Competitive Compensation</h4>
            <p>Industry-leading salaries, equity participation, and performance bonuses aligned with company success.</p>
          </div>
          <div className="perk-card fi">
            <div className="perk-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5l7 7z"/>
              </svg>
            </div>
            <h4>Comprehensive Benefits</h4>
            <p>Full health, dental, vision coverage, 401k matching, and flexible spending accounts.</p>
          </div>
          <div className="perk-card fi">
            <div className="perk-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M2 12h20"/>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              </svg>
            </div>
            <h4>Remote-First Culture</h4>
            <p>Work from anywhere with flexible hours and quarterly team gatherings in exciting locations.</p>
          </div>
          <div className="perk-card fi">
            <div className="perk-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
              </svg>
            </div>
            <h4>Learning & Development</h4>
            <p>$5,000 annual learning budget, conference attendance, and certification support.</p>
          </div>
          <div className="perk-card fi">
            <div className="perk-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
                <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
                <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/>
                <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
              </svg>
            </div>
            <h4>Career Growth</h4>
            <p>Clear advancement paths, mentorship programs, and leadership development opportunities.</p>
          </div>
          <div className="perk-card fi">
            <div className="perk-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
                <path d="M3 3v5h5"/>
                <path d="M12 7v5l4 2"/>
              </svg>
            </div>
            <h4>Work-Life Balance</h4>
            <p>Unlimited PTO, sabbatical programs, and mental health support resources.</p>
          </div>
        </div>
      </section>

      <section className="sec sec-bg">
        <h2 style={{marginBottom:'3.5rem'}}>Open Positions</h2>
        
        <div className="role-item fi">
          <div className="role-info">
            <h4>Senior AI/ML Engineer</h4>
            <p>Lead the development of enterprise AI solutions, working with cutting-edge machine learning technologies and Fortune 500 clients.</p>
            <div className="role-tags">
              <span className="rtag">Python</span>
              <span className="rtag">TensorFlow</span>
              <span className="rtag">AWS</span>
              <span className="rtag">Remote</span>
            </div>
          </div>
          <button className="role-apply">Apply Now</button>
        </div>

        <div className="role-item fi">
          <div className="role-info">
            <h4>Cloud Solutions Architect</h4>
            <p>Design and implement enterprise cloud architectures on AWS, Azure, and Google Cloud for large-scale transformations.</p>
            <div className="role-tags">
              <span className="rtag">AWS</span>
              <span className="rtag">Kubernetes</span>
              <span className="rtag">Terraform</span>
              <span className="rtag">Remote</span>
            </div>
          </div>
          <button className="role-apply">Apply Now</button>
        </div>

        <div className="role-item fi">
          <div className="role-info">
            <h4>Senior Security Consultant</h4>
            <p>Lead cybersecurity initiatives for enterprise clients, implementing comprehensive security frameworks and compliance programs.</p>
            <div className="role-tags">
              <span className="rtag">Security</span>
              <span className="rtag">Compliance</span>
              <span className="rtag">CISSP</span>
              <span className="rtag">Remote</span>
            </div>
          </div>
          <button className="role-apply">Apply Now</button>
        </div>

        <div className="role-item fi">
          <div className="role-info">
            <h4>Data Engineering Lead</h4>
            <p>Build scalable data pipelines and analytics platforms that power AI solutions for enterprise clients.</p>
            <div className="role-tags">
              <span className="rtag">Spark</span>
              <span className="rtag">Kafka</span>
              <span className="rtag">Snowflake</span>
              <span className="rtag">Remote</span>
            </div>
          </div>
          <button className="role-apply">Apply Now</button>
        </div>

        <div className="role-item fi">
          <div className="role-info">
            <h4>DevOps Engineer</h4>
            <p>Automate deployment pipelines and infrastructure management for enterprise-scale applications and AI systems.</p>
            <div className="role-tags">
              <span className="rtag">Docker</span>
              <span className="rtag">Jenkins</span>
              <span className="rtag">GitLab</span>
              <span className="rtag">Remote</span>
            </div>
          </div>
          <button className="role-apply">Apply Now</button>
        </div>
      </section>
    </>
  );
}