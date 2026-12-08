import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, MessageSquare, Send } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Live Apps', href: '#simulator' },
  { name: 'Projects', href: '#projects' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar({ onNavigateSection, isProjectDetailPage = false }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#about');
  const [hoveredHref, setHoveredHref] = useState(null);
  const clickScrollLockRef = useRef(false);
  const clickLockTimerRef = useRef(null);

  useEffect(() => {
    const updateActiveSection = () => {
      setIsScrolled(window.scrollY > 30);

      if (isProjectDetailPage) {
        setActiveSection('#projects');
        return;
      }

      if (clickScrollLockRef.current) return;

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;
      if (nearBottom) {
        setActiveSection('#contact');
        return;
      }

      const viewportAnchor = 170;
      const sections = navLinks
        .map((link) => {
          const el = document.querySelector(link.href);
          if (!el) return null;
          return { href: link.href, top: el.getBoundingClientRect().top };
        })
        .filter(Boolean);

      if (sections.length === 0) return;

      // Pick the section closest to (and above) the top anchor
      const passed = sections.filter((s) => s.top <= viewportAnchor);
      if (passed.length > 0) {
        const current = passed.reduce((best, item) => (item.top > best.top ? item : best), passed[0]);
        setActiveSection(current.href);
      } else {
        // Fallback to topmost section in DOM
        const firstVisible = sections.reduce((best, item) => (item.top < best.top ? item : best), sections[0]);
        setActiveSection(firstVisible.href);
      }
    };

    const releaseLockOnUserInput = () => {
      clickScrollLockRef.current = false;
      if (clickLockTimerRef.current) {
        clearTimeout(clickLockTimerRef.current);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('wheel', releaseLockOnUserInput, { passive: true });
    window.addEventListener('touchstart', releaseLockOnUserInput, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('wheel', releaseLockOnUserInput);
      window.removeEventListener('touchstart', releaseLockOnUserInput);
      if (clickLockTimerRef.current) {
        clearTimeout(clickLockTimerRef.current);
      }
    };
  }, [isProjectDetailPage]);

  const handleNavClick = (e, href) => {
    setActiveSection(href);
    clickScrollLockRef.current = true;
    if (clickLockTimerRef.current) {
      clearTimeout(clickLockTimerRef.current);
    }
    clickLockTimerRef.current = setTimeout(() => {
      clickScrollLockRef.current = false;
    }, 750);

    if (onNavigateSection) {
      e.preventDefault();
      onNavigateSection(href);
    }
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: 'all 0.3s ease',
        background: isScrolled
          ? 'rgba(7, 10, 18, 0.88)'
          : 'transparent',
        backdropFilter: isScrolled ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(16px)' : 'none',
        borderBottom: isScrolled
          ? '1px solid rgba(255, 255, 255, 0.08)'
          : '1px solid transparent',
        padding: isScrolled ? '0.75rem 0' : '1.25rem 0',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Brand Logo */}
        <a
          href="#about"
          onClick={(e) => handleNavClick(e, '#about')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            textDecoration: 'none',
          }}
        >
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #06b6d4, #10b981)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '900',
              fontSize: '1.2rem',
              color: '#041018',
              boxShadow: '0 0 15px rgba(6, 182, 212, 0.4)',
            }}
          >
            MA
          </div>
          <div>
            <div style={{ fontWeight: '800', fontSize: '1.1rem', letterSpacing: '-0.02em', color: '#fff' }}>
              Mohammad Aamir
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--accent-cyan-light)', fontWeight: '600', letterSpacing: '0.04em' }}>
              React Native & React.js
            </div>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
          }}
          className="desktop-nav"
        >
          {navLinks.map((link) => {
            const isActive = (isProjectDetailPage ? '#projects' : activeSection) === link.href;
            const isHovered = hoveredHref === link.href;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                onMouseEnter={() => setHoveredHref(link.href)}
                onMouseLeave={() => setHoveredHref(null)}
                style={{
                  fontSize: '0.9rem',
                  fontWeight: isActive ? '700' : '500',
                  color: isActive
                    ? '#070a12'
                    : isHovered
                      ? 'var(--accent-cyan-light)'
                      : 'var(--text-muted)',
                  background: isActive
                    ? '#ffffff'
                    : isHovered
                      ? 'rgba(255, 255, 255, 0.06)'
                      : 'transparent',
                  padding: '0.45rem 0.9rem',
                  borderRadius: 'var(--radius-full)',
                  boxShadow: isActive ? '0 4px 16px rgba(255, 255, 255, 0.18)' : 'none',
                  transition: 'all 0.22s ease',
                  whiteSpace: 'nowrap',
                }}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Desktop Right CTAs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }} className="desktop-nav">
          <a
            href={personalInfo.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-sm"
            title="Chat directly on WhatsApp"
          >
            <MessageSquare size={16} />
            <span>WhatsApp</span>
          </a>

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="btn btn-primary btn-sm"
          >
            <span>Let's Talk</span>
            <Send size={15} />
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="mobile-toggle"
          aria-label="Toggle menu"
          style={{
            display: 'none',
            padding: '0.5rem',
            color: '#fff',
            borderRadius: '8px',
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--border-light)',
          }}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: 'rgba(10, 14, 23, 0.98)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderBottom: '1px solid var(--border-light)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.8)',
          }}
        >
          {navLinks.map((link) => {
            const isActive = (isProjectDetailPage ? '#projects' : activeSection) === link.href;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  handleNavClick(e, link.href);
                }}
                style={{
                  fontSize: '1.02rem',
                  fontWeight: isActive ? '700' : '600',
                  color: isActive ? '#070a12' : 'var(--text-main)',
                  background: isActive ? '#ffffff' : 'transparent',
                  padding: '0.65rem 1rem',
                  borderRadius: isActive ? '12px' : '0',
                  borderBottom: isActive ? 'none' : '1px solid rgba(255, 255, 255, 0.05)',
                  transition: 'all 0.2s ease',
                }}
              >
                {link.name}
              </a>
            );
          })}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
            <a
              href={personalInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              onClick={() => setMobileMenuOpen(false)}
            >
              <MessageSquare size={18} />
              <span>Direct WhatsApp Chat</span>
            </a>

            <a
              href="#contact"
              className="btn btn-primary"
              onClick={(e) => {
                setMobileMenuOpen(false);
                handleNavClick(e, '#contact');
              }}
            >
              <Send size={18} />
              <span>Get in Touch</span>
            </a>
          </div>
        </div>
      )}

      {/* Media Query for Header */}
      <style>{`
        @media (max-width: 900px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-toggle {
            display: flex !important;
          }
        }
      `}</style>
    </header>
  );
}
