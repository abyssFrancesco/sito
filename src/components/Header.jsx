import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Projects', path: '/projects' },
  { label: 'Contact', path: '/contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  return (
    <>
      <header style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: '0 24px',
        height: '72px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: scrolled
          ? 'rgba(8, 8, 8, 0.85)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled
          ? '1px solid rgba(255, 255, 255, 0.06)'
          : '1px solid transparent',
        transition: 'all 0.4s ease',
      }}>
        {/* Logo */}
        <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '34px',
            height: '34px',
            background: 'var(--orange)',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-display)',
            fontWeight: '800',
            fontSize: '16px',
            color: 'white',
            flexShrink: 0,
          }}>M</div>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontWeight: '700',
            fontSize: '16px',
            letterSpacing: '-0.02em',
            color: 'white',
          }}>Mario Rossi</span>
        </NavLink>

        {/* Desktop Nav */}
        <nav style={{ display: 'flex', gap: '4px' }} className="desktop-nav">
          {navLinks.map(link => (
            <NavLink
              key={link.path}
              to={link.path}
              style={({ isActive }) => ({
                padding: '8px 16px',
                borderRadius: '100px',
                fontFamily: 'var(--font-body)',
                fontWeight: '500',
                fontSize: '14px',
                color: isActive ? 'white' : 'rgba(255,255,255,0.5)',
                background: isActive ? 'rgba(255,255,255,0.08)' : 'transparent',
                transition: 'all 0.2s ease',
                letterSpacing: '0.01em',
              })}
              onMouseEnter={e => {
                if (!e.currentTarget.style.background.includes('0.08')) {
                  e.currentTarget.style.color = 'rgba(255,255,255,0.8)'
                  e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                }
              }}
              onMouseLeave={e => {
                // React re-evaluates active state
              }}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="/contact"
          className="desktop-nav"
          style={{
            padding: '9px 20px',
            borderRadius: '100px',
            background: 'var(--orange)',
            color: 'white',
            fontFamily: 'var(--font-display)',
            fontWeight: '600',
            fontSize: '13px',
            letterSpacing: '0.03em',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = '#ff5520'
            e.currentTarget.style.boxShadow = '0 0 24px rgba(255,69,0,0.4)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'var(--orange)'
            e.currentTarget.style.boxShadow = 'none'
          }}
        >
          Contattami
        </a>

        {/* Hamburger */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: 'none',
            flexDirection: 'column',
            gap: '5px',
            padding: '8px',
          }}
        >
          <span style={{
            display: 'block',
            width: '22px',
            height: '2px',
            background: 'white',
            borderRadius: '2px',
            transition: 'all 0.3s ease',
            transform: menuOpen ? 'rotate(45deg) translateY(7px)' : 'none',
          }} />
          <span style={{
            display: 'block',
            width: '22px',
            height: '2px',
            background: 'white',
            borderRadius: '2px',
            transition: 'all 0.3s ease',
            opacity: menuOpen ? 0 : 1,
          }} />
          <span style={{
            display: 'block',
            width: '22px',
            height: '2px',
            background: 'white',
            borderRadius: '2px',
            transition: 'all 0.3s ease',
            transform: menuOpen ? 'rotate(-45deg) translateY(-7px)' : 'none',
          }} />
        </button>
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 99,
          background: 'rgba(8,8,8,0.97)',
          backdropFilter: 'blur(20px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          animation: 'fadeIn 0.3s ease',
        }}>
          {navLinks.map((link, i) => (
            <NavLink
              key={link.path}
              to={link.path}
              style={({ isActive }) => ({
                fontFamily: 'var(--font-display)',
                fontWeight: '700',
                fontSize: '36px',
                color: isActive ? 'var(--orange)' : 'rgba(255,255,255,0.7)',
                letterSpacing: '-0.02em',
                padding: '8px 24px',
              })}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </>
  )
}
