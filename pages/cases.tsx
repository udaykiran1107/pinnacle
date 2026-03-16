import Head from 'next/head';

export default function Cases() {
  return (
    <>
      <Head>
        <title>Case Studies - Pinnacle Edge Consulting</title>
        <meta name="description" content="Explore our successful enterprise technology transformations and measurable business results." />
      </Head>

      <section className="phero">
        <div className="hero-grid"></div>
        <div className="hero-glow"></div>
        <div className="phero-inner">
          <h1>Success Stories</h1>
          <p className="sub">Discover how we've helped enterprise clients achieve remarkable results through strategic technology implementations, AI solutions, and digital transformation initiatives.</p>
        </div>
      </section>

      <section className="sec sec-surface">
        <div className="case-full fi">
          <div className="case-head">
            <div className="case-big-n">01</div>
            <div>
              <h3>Global Financial Services AI Transformation</h3>
              <p>Implemented enterprise-wide AI solutions for fraud detection, risk assessment, and customer service automation, serving 50M+ customers across 40 countries.</p>
            </div>
          </div>
          <div className="case-body">
            <div className="case-sec">
              <span className="case-lbl">Challenge</span>
              <h4>Legacy Systems & Manual Processes</h4>
              <p>Manual fraud detection processes were causing $200M+ annual losses and poor customer experience with 48-hour resolution times.</p>
            </div>
            <div className="case-sec">
              <span className="case-lbl">Solution</span>
              <h4>AI-Powered Detection Platform</h4>
              <p>Deployed machine learning models for real-time fraud detection, automated risk scoring, and intelligent customer service chatbots.</p>
            </div>
            <div className="case-sec">
              <span className="case-lbl">Results</span>
              <h4>Measurable Impact</h4>
              <ul className="res-list">
                <li>85% reduction in fraud losses</li>
                <li>Real-time transaction processing</li>
                <li>40% improvement in customer satisfaction</li>
                <li>$150M annual cost savings</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="case-full fi">
          <div className="case-head">
            <div className="case-big-n">02</div>
            <div>
              <h3>Healthcare Cloud Migration & Analytics</h3>
              <p>Migrated critical healthcare infrastructure to AWS cloud with advanced analytics for patient outcomes and operational efficiency across 200+ facilities.</p>
            </div>
          </div>
          <div className="case-body">
            <div className="case-sec">
              <span className="case-lbl">Challenge</span>
              <h4>Outdated Infrastructure</h4>
              <p>Legacy on-premise systems couldn't scale to handle growing patient data volumes and regulatory compliance requirements.</p>
            </div>
            <div className="case-sec">
              <span className="case-lbl">Solution</span>
              <h4>Cloud-Native Architecture</h4>
              <p>Designed HIPAA-compliant AWS infrastructure with real-time analytics, predictive modeling, and automated compliance monitoring.</p>
            </div>
            <div className="case-sec">
              <span className="case-lbl">Results</span>
              <h4>Transformational Outcomes</h4>
              <ul className="res-list">
                <li>99.99% system uptime achieved</li>
                <li>60% reduction in IT costs</li>
                <li>15% improvement in patient outcomes</li>
                <li>Full HIPAA compliance maintained</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="case-full fi">
          <div className="case-head">
            <div className="case-big-n">03</div>
            <div>
              <h3>Manufacturing IoT & Predictive Analytics</h3>
              <p>Implemented IoT sensors and predictive analytics across 50+ manufacturing facilities to optimize production efficiency and reduce downtime.</p>
            </div>
          </div>
          <div className="case-body">
            <div className="case-sec">
              <span className="case-lbl">Challenge</span>
              <h4>Unplanned Downtime</h4>
              <p>Equipment failures were causing $50M+ annual losses with average downtime of 72 hours per incident across manufacturing facilities.</p>
            </div>
            <div className="case-sec">
              <span className="case-lbl">Solution</span>
              <h4>Predictive Maintenance Platform</h4>
              <p>Deployed 10,000+ IoT sensors with machine learning algorithms for predictive maintenance and real-time production optimization.</p>
            </div>
            <div className="case-sec">
              <span className="case-lbl">Results</span>
              <h4>Operational Excellence</h4>
              <ul className="res-list">
                <li>75% reduction in unplanned downtime</li>
                <li>25% increase in production efficiency</li>
                <li>$40M annual cost savings</li>
                <li>Predictive accuracy of 95%+</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}