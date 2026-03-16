import Head from 'next/head';

export default function Industries() {
  return (
    <>
      <Head>
        <title>Industries - Pinnacle Edge Consulting</title>
        <meta name="description" content="Specialized enterprise technology solutions across key industries including finance, healthcare, manufacturing, and retail." />
      </Head>

      <section className="phero">
        <div className="hero-grid"></div>
        <div className="hero-glow"></div>
        <div className="phero-inner">
          <h1>Industry Expertise</h1>
          <p className="sub">Deep domain knowledge across key industries enables us to deliver tailored solutions that address specific regulatory requirements, operational challenges, and growth opportunities.</p>
        </div>
      </section>

      <section className="sec sec-surface">
        <h2 style={{marginBottom:'3.5rem'}}>Specialized Solutions by Industry</h2>
        <div className="grid2">
          <div className="ind-card vcard fi">
            <h3>Financial Services</h3>
            <p>Comprehensive solutions for banks, insurance companies, and fintech organizations focused on regulatory compliance, risk management, and customer experience.</p>
            <ul className="ind-bul">
              <li>AI-powered fraud detection and prevention</li>
              <li>Regulatory compliance automation (SOX, PCI DSS)</li>
              <li>Real-time risk assessment and monitoring</li>
              <li>Customer analytics and personalization</li>
              <li>Blockchain and cryptocurrency solutions</li>
            </ul>
          </div>
          <div className="ind-card vcard fi">
            <h3>Healthcare & Life Sciences</h3>
            <p>HIPAA-compliant solutions for hospitals, pharmaceutical companies, and medical device manufacturers to improve patient outcomes and operational efficiency.</p>
            <ul className="ind-bul">
              <li>Electronic health record (EHR) optimization</li>
              <li>Clinical trial data management</li>
              <li>Medical imaging AI and diagnostics</li>
              <li>Drug discovery and development platforms</li>
              <li>Telemedicine and remote patient monitoring</li>
            </ul>
          </div>
          <div className="ind-card vcard fi">
            <h3>Manufacturing & Industrial</h3>
            <p>Smart manufacturing solutions leveraging IoT, AI, and automation to optimize production, reduce costs, and improve quality control.</p>
            <ul className="ind-bul">
              <li>Predictive maintenance and asset optimization</li>
              <li>Supply chain visibility and optimization</li>
              <li>Quality control automation with computer vision</li>
              <li>Energy management and sustainability</li>
              <li>Digital twin and simulation platforms</li>
            </ul>
          </div>
          <div className="ind-card vcard fi">
            <h3>Retail & E-commerce</h3>
            <p>Customer-centric solutions for omnichannel retail experiences, inventory optimization, and personalized marketing at scale.</p>
            <ul className="ind-bul">
              <li>Personalized recommendation engines</li>
              <li>Inventory optimization and demand forecasting</li>
              <li>Customer journey analytics</li>
              <li>Dynamic pricing and promotion optimization</li>
              <li>Omnichannel experience platforms</li>
            </ul>
          </div>
          <div className="ind-card vcard fi">
            <h3>Technology & Software</h3>
            <p>Scalable infrastructure and development solutions for SaaS companies, startups, and enterprise software organizations.</p>
            <ul className="ind-bul">
              <li>Cloud-native application development</li>
              <li>DevOps and CI/CD pipeline automation</li>
              <li>Microservices architecture design</li>
              <li>API management and integration</li>
              <li>Performance optimization and scaling</li>
            </ul>
          </div>
          <div className="ind-card vcard fi">
            <h3>Energy & Utilities</h3>
            <p>Smart grid solutions, renewable energy optimization, and regulatory compliance for utility companies and energy providers.</p>
            <ul className="ind-bul">
              <li>Smart grid and meter data management</li>
              <li>Renewable energy forecasting and optimization</li>
              <li>Asset management for critical infrastructure</li>
              <li>Regulatory reporting and compliance</li>
              <li>Customer engagement and billing platforms</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}