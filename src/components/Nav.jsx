import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../data.js';

export default function Nav({ menuOpen, setMenuOpen }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={'nav' + (scrolled ? ' scrolled' : '')}>
      <div className="wrap nav-inner">
        <a href="#top" className="brand">
          <div className="brand-mark"><span /></div>
          <div>
            <div className="brand-name">Safana Umer</div>
            <span className="brand-sub">Bridal Atelier</span>
          </div>
        </a>

        <div className="nav-links">
          {NAV_LINKS.map((l) => (
            <a key={l.href} className="nav-link" href={l.href}>
              {l.label}
            </a>
          ))}
          <a href="#book" className="btn-gold" style={{ padding: '12px 26px' }}>
            Book
          </a>
        </div>

        <button
          className={'hamburger' + (menuOpen ? ' open' : '')}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}
