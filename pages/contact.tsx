import Head from 'next/head';

export default function Contact() {
  return (
    <>
      <Head>
        <title>Contact - Pinnacle Edge Consulting</title>
        <meta name="description" content="Get in touch with our enterprise technology consulting team." />
      </Head>

      <section className="phero">
        <div className="hero-grid"></div>
        <div className="hero-glow"></div>
        <div className="phero-inner">
          <h1>Get in Touch</h1>
          <p className="sub">Ready to transform your business with enterprise AI and cloud solutions? Our team of experts is here to help you navigate your digital transformation journey.</p>
        </div>
      </section>

      <section className="sec sec-surface">
        <div className="contact-grid">
          <div className="contact-info">
            <h3>Let's Start a Conversation</h3>
            <p>Whether you're looking to implement AI solutions, migrate to the cloud, or enhance your security posture, we're here to help. Reach out to discuss your specific needs and learn how we can drive measurable results for your organization.</p>

            <div className="ci-item">
              <div className="ci-box">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div>
                <div className="ci-lbl">Address</div>
                <div className="ci-val">123 Innovation Drive<br/>San Francisco, CA 94105</div>
              </div>
            </div>

            <div className="ci-item">
              <div className="ci-box">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <div>
                <div className="ci-lbl">Phone</div>
                <div className="ci-val"><a href="tel:+1-555-123-4567">+1 (555) 123-4567</a></div>
              </div>
            </div>

            <div className="ci-item">
              <div className="ci-box">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
              </div>
              <div>
                <div className="ci-lbl">Email</div>
                <div className="ci-val"><a href="mailto:hello@pinnacle-edge.com">hello@pinnacle-edge.com</a></div>
              </div>
            </div>

            <div className="ci-item">
              <div className="ci-box">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <div>
                <div className="ci-lbl">Business Hours</div>
                <div className="ci-val">Monday - Friday<br/>9:00 AM - 6:00 PM PST</div>
              </div>
            </div>
          </div>

          <div className="cf-box">
            <h3>Send us a Message</h3>
            <p>Complete the form below and our team will be in touch shortly.</p>
            
            <form style={{display:'flex', flexDirection:'column', gap:'1rem'}}>
              <div className="frow">
                <input type="text" placeholder="First Name" required />
                <input type="text" placeholder="Last Name" required />
              </div>
              <input type="email" placeholder="Business Email" required style={{width:'100%'}} />
              <input type="text" placeholder="Company" required style={{width:'100%'}} />
              <select required style={{width:'100%'}}>
                <option value="">Select Service of Interest</option>
                <option>AI Implementation</option>
                <option>Cloud Migration</option>
                <option>Security Solutions</option>
                <option>Data Analytics</option>
                <option>Strategic Consulting</option>
              </select>
              <textarea placeholder="Tell us about your initiative" required></textarea>
              <button className="btn" type="submit" style={{width:'100%', justifyContent:'center'}}>Send Message</button>
            </form>

            <div className="map-ph">
              <div className="map-inner">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <div>View our location and visit our office</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}