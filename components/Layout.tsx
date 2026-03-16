import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect } from 'react';

export default function Layout({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  useEffect(() => {
    // Fade in animation observer
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('v');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.fi').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [router.pathname]);

  return (
    <>
      <nav>
        <Link href="/" className="logo">
          Pinnacle<span>Edge</span>
        </Link>
        <div className="nav-links">
          <Link href="/" className={router.pathname === '/' ? 'active' : ''}>
            Home
          </Link>
          <Link href="/services" className={router.pathname === '/services' ? 'active' : ''}>
            Services
          </Link>
          <Link href="/cases" className={router.pathname === '/cases' ? 'active' : ''}>
            Cases
          </Link>
          <Link href="/industries" className={router.pathname === '/industries' ? 'active' : ''}>
            Industries
          </Link>
          <Link href="/about" className={router.pathname === '/about' ? 'active' : ''}>
            About
          </Link>
          <Link href="/careers" className={router.pathname === '/careers' ? 'active' : ''}>
            Careers
          </Link>
          <Link href="/insights" className={router.pathname === '/insights' ? 'active' : ''}>
            Insights
          </Link>
          <Link href="/contact" className={router.pathname === '/contact' ? 'active' : ''}>
            Contact
          </Link>
        </div>
        <Link href="/contact" className="nav-cta">
          Get Started
        </Link>
        <button className="hamburger" onClick={() => document.querySelector('.nav-links')?.classList.toggle('mobile')}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>

      <main>{children}</main>

      <footer>
        <div className="foot-top">
          <div className="foot-brand">
            <Link href="/" className="logo">
              Pinnacle<span>Edge</span>
            </Link>
            <p>Enterprise technology consulting delivering AI, cloud, and strategic solutions for digital transformation at scale.</p>
          </div>
          <div className="foot-col">
            <h4>Company</h4>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/careers">Careers</Link></li>
              <li><Link href="/insights">Insights</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="foot-col">
            <h4>Services</h4>
            <ul>
              <li><Link href="/services">Solutions</Link></li>
              <li><Link href="/cases">Case Studies</Link></li>
              <li><Link href="/industries">Industries</Link></li>
              <li><a>Security</a></li>
            </ul>
          </div>
          <div className="foot-col">
            <h4>Connect</h4>
            <ul>
              <li><a>LinkedIn</a></li>
              <li><a>Twitter</a></li>
              <li><a>GitHub</a></li>
              <li><a>Email</a></li>
            </ul>
          </div>
        </div>

        <div className="foot-bot">
          <p>&copy; 2024 Pinnacle Edge Consulting. All rights reserved.</p>
          <div className="foot-legal">
            <a>Privacy Policy</a>
            <a>Terms of Service</a>
            <a>Cookie Settings</a>
          </div>
        </div>
      </footer>
    </>
  );
}