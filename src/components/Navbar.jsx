import { useState, useEffect } from 'react';

const links = [
  { label: 'Home', target: 'intro' },
  { label: 'Services', target: 'services' },
  { label: 'Portfolio', target: 'work' },
  { label: 'Team', target: 'team' },
  { label: 'Contact', target: 'contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('intro');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);

      // Determine active section
      const sections = links.map((l) => document.getElementById(l.target));
      let current = 'intro';
      for (const section of sections) {
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 120) current = section.id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <>
      <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
        <div className="nav-in">
          <a className="nav-logo" onClick={() => scrollTo('intro')}>Nova Solutions</a>
          <div className="nav-links">
            {links.map((l) => (
              <a
                key={l.target}
                className={activeSection === l.target ? 'active' : ''}
                onClick={() => scrollTo(l.target)}
              >
                {l.label}
              </a>
            ))}
            <button className="btn-nav" onClick={() => scrollTo('contact')}>Get Started</button>
          </div>
          <button
            className={`hamburger ${mobileOpen ? 'open' : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>
      <div className={`mobile-overlay ${mobileOpen ? 'open' : ''}`}>
        {links.map((l) => (
          <a
            key={l.target}
            className={activeSection === l.target ? 'active' : ''}
            onClick={() => scrollTo(l.target)}
          >
            {l.label}
          </a>
        ))}
      </div>
    </>
  );
}
