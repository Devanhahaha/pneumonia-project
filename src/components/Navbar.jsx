import { useState, useEffect } from 'react';
import { LuShieldCheck } from 'react-icons/lu';
import './Navbar.css';

const navLinks = [
  { label: 'Beranda', href: '#hero' },
  { label: 'Klasifikasi', href: '#klasifikasi' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Panduan', href: '#panduan' },
];

export default function Navbar() {

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      // Scroll-spy: detect active section
      const sections = navLinks.map(l => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(`#${sections[i]}`);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setIsMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const offset = 80; // navbar height offset
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };
  
  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`} role="navigation" aria-label="Navigasi utama">
      <div className="container">
        <a
          href="#hero"
          className="navbar__brand"
          onClick={(e) => handleLinkClick(e, '#hero')}
          aria-label="PneumoScan AI - Kembali ke beranda"
        >
          <div className="navbar__brand-icon">
            <LuShieldCheck />
          </div>
          <div className="navbar__brand-text">
            Pneumo<span>Scan</span> AI
          </div>
        </a>
        <button
          className={`navbar__toggle ${isMobileOpen ? 'open' : ''}`}
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label={isMobileOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={isMobileOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <div className={`navbar__links ${isMobileOpen ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`navbar__link ${activeSection === link.href ? 'active' : ''}`}
              onClick={(e) => handleLinkClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}