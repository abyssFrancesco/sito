import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import BentoCard from '../components/BentoCard'
import SpotifyPlayer from '../components/SpotifyPlayer'

const skills = ['React', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'Docker', 'GraphQL', 'Figma', 'AWS', 'Git']

const techBadge = (tech, index) => (
  <span key={tech} style={{
    display: 'inline-flex',
    alignItems: 'center',
    padding: '4px 10px',
    borderRadius: '100px',
    background: index % 3 === 0
      ? 'rgba(255,69,0,0.12)'
      : index % 3 === 1
      ? 'rgba(255,255,255,0.06)'
      : 'rgba(255,255,255,0.04)',
    border: `1px solid ${index % 3 === 0 ? 'rgba(255,69,0,0.2)' : 'rgba(255,255,255,0.08)'}`,
    fontSize: '11px',
    fontWeight: '500',
    color: index % 3 === 0 ? 'var(--orange)' : 'rgba(255,255,255,0.6)',
    letterSpacing: '0.02em',
    fontFamily: 'var(--font-body)',
  }}>{tech}</span>
)

export default function Home() {
  const [loaded, setLoaded] = useState(false)
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })
  const heroRef = useRef(null)

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100)
  }, [])

  const handleMouseMove = (e) => {
    if (!heroRef.current) return
    const rect = heroRef.current.getBoundingClientRect()
    setCursorPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <main style={{ paddingTop: '72px' }}>
      {/* HERO SECTION */}
      <section
        ref={heroRef}
        onMouseMove={handleMouseMove}
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
          padding: '80px 32px 60px',
        }}
      >
        {/* Cursor glow */}
        <div style={{
          position: 'absolute',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,69,0,0.06) 0%, transparent 70%)',
          transform: `translate(${cursorPos.x - 300}px, ${cursorPos.y - 300}px)`,
          pointerEvents: 'none',
          transition: 'transform 0.3s ease',
          zIndex: 0,
        }} />

        {/* Background orbs */}
        <div style={{
          position: 'absolute',
          top: '10%',
          right: '10%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,69,0,0.08) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
          animation: 'float 8s ease-in-out infinite',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '20%',
          left: '5%',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,120,0,0.05) 0%, transparent 70%)',
          filter: 'blur(80px)',
          pointerEvents: 'none',
          animation: 'float 12s ease-in-out infinite reverse',
        }} />

        {/* Grid pattern */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          pointerEvents: 'none',
        }} />

        {/* Content */}
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
          {/* Status badge */}
          <div
            className={`${loaded ? 'animate-fade-up' : 'opacity-0'}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              borderRadius: '100px',
              border: '1px solid rgba(255,69,0,0.2)',
              background: 'rgba(255,69,0,0.08)',
              marginBottom: '32px',
            }}
          >
            <span style={{
              width: '6px', height: '6px', borderRadius: '50%',
              background: '#4ade80',
              boxShadow: '0 0 8px #4ade80',
              animation: 'blink 2s infinite',
            }} />
            <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', fontWeight: '500', letterSpacing: '0.04em' }}>
              Disponibile per nuove opportunità
            </span>
          </div>

          {/* Hero headline */}
          <h1
            className={`${loaded ? 'animate-fade-up delay-100' : 'opacity-0'}`}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(48px, 8vw, 110px)',
              fontWeight: '800',
              letterSpacing: '-0.04em',
              lineHeight: '0.95',
              marginBottom: '32px',
              maxWidth: '900px',
            }}
          >
            Full-Stack
            <br />
            <span style={{ color: 'var(--orange)' }}>Developer</span>
            <span style={{
              display: 'inline-block',
              width: '12px',
              height: '12px',
              background: 'var(--orange)',
              borderRadius: '50%',
              marginLeft: '16px',
              verticalAlign: 'middle',
              animation: 'pulse-glow 2s ease-in-out infinite',
            }} />
          </h1>

          {/* Subtitle */}
          <p
            className={`${loaded ? 'animate-fade-up delay-200' : 'opacity-0'}`}
            style={{
              fontSize: 'clamp(15px, 2vw, 18px)',
              color: 'rgba(255,255,255,0.45)',
              maxWidth: '520px',
              lineHeight: '1.7',
              fontWeight: '300',
              marginBottom: '48px',
            }}
          >
            Costruisco prodotti digitali moderni con React, Node.js e TypeScript.
            Appassionato di UX, performance e architetture scalabili.
          </p>

          {/* CTAs */}
          <div
            className={`${loaded ? 'animate-fade-up delay-300' : 'opacity-0'}`}
            style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '80px' }}
          >
            <Link
              to="/projects"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '14px 28px',
                borderRadius: '100px',
                background: 'var(--orange)',
                color: 'white',
                fontFamily: 'var(--font-display)',
                fontWeight: '600',
                fontSize: '14px',
                letterSpacing: '0.02em',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#ff5520'
                e.currentTarget.style.boxShadow = '0 0 30px rgba(255,69,0,0.4)'
                e.currentTarget.style.transform = 'scale(1.02)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'var(--orange)'
                e.currentTarget.style.boxShadow = 'none'
                e.currentTarget.style.transform = 'scale(1)'
              }}
            >
              Vedi i Progetti
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <Link
              to="/contact"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '14px 28px',
                borderRadius: '100px',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: 'white',
                fontFamily: 'var(--font-display)',
                fontWeight: '600',
                fontSize: '14px',
                letterSpacing: '0.02em',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.1)'
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.06)'
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
              </svg>
              Scrivimi
            </Link>
          </div>

          {/* Bento Grid */}
          <div
            className={`${loaded ? 'animate-fade-up delay-400' : 'opacity-0'}`}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(12, 1fr)',
              gap: '16px',
            }}
          >
            {/* About card - large */}
            <BentoCard glow style={{ gridColumn: 'span 5', padding: '28px' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: 'var(--orange-dim)',
                border: '1px solid rgba(255,69,0,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '16px',
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.8">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
              </div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '11px',
                fontWeight: '600',
                color: 'var(--orange)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '8px',
              }}>Chi sono</div>
              <p style={{
                fontSize: '14px',
                color: 'rgba(255,255,255,0.6)',
                lineHeight: '1.7',
                fontWeight: '300',
              }}>
                Developer con 4+ anni di esperienza. Costruisco applicazioni web performanti, 
                da startup a prodotti enterprise. Baso sempre su un codice pulito e user experience eccellente.
              </p>
              <Link
                to="/about"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  marginTop: '20px',
                  fontSize: '12px',
                  fontWeight: '600',
                  color: 'var(--orange)',
                  letterSpacing: '0.04em',
                  fontFamily: 'var(--font-display)',
                }}
              >
                Scopri di più
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            </BentoCard>

            {/* Stats cards */}
            <div style={{ gridColumn: 'span 3', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <BentoCard style={{ padding: '24px', flex: 1 }}>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '44px',
                  fontWeight: '800',
                  color: 'var(--orange)',
                  letterSpacing: '-0.04em',
                  lineHeight: '1',
                  marginBottom: '6px',
                }}>4+</div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', fontWeight: '400' }}>Anni di esperienza</div>
              </BentoCard>
              <BentoCard style={{ padding: '24px', flex: 1 }}>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '44px',
                  fontWeight: '800',
                  color: 'white',
                  letterSpacing: '-0.04em',
                  lineHeight: '1',
                  marginBottom: '6px',
                }}>20+</div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', fontWeight: '400' }}>Progetti completati</div>
              </BentoCard>
            </div>

            {/* Spotify */}
            <div style={{ gridColumn: 'span 4' }}>
              <SpotifyPlayer />
            </div>

            {/* Skills card */}
            <BentoCard style={{ gridColumn: 'span 7', padding: '28px' }}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '11px',
                fontWeight: '600',
                color: 'rgba(255,255,255,0.3)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '16px',
              }}>Tech Stack</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {skills.map((s, i) => techBadge(s, i))}
              </div>
            </BentoCard>

            {/* Location card */}
            <BentoCard style={{ gridColumn: 'span 2', padding: '24px' }}>
              <div style={{
                fontSize: '28px',
                marginBottom: '8px',
              }}>🇮🇹</div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '13px',
                fontWeight: '700',
                color: 'white',
                marginBottom: '4px',
              }}>Milano</div>
              <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)', fontWeight: '300' }}>Remote friendly</div>
            </BentoCard>

            {/* GitHub activity card */}
            <BentoCard style={{ gridColumn: 'span 3', padding: '24px' }}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '11px',
                fontWeight: '600',
                color: 'rgba(255,255,255,0.3)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '14px',
              }}>GitHub</div>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(7, 1fr)',
                gap: '3px',
              }}>
                {Array.from({ length: 49 }, (_, i) => {
                  const intensity = Math.random()
                  const color = intensity > 0.8
                    ? 'var(--orange)'
                    : intensity > 0.5
                    ? 'rgba(255,69,0,0.4)'
                    : intensity > 0.2
                    ? 'rgba(255,255,255,0.1)'
                    : 'rgba(255,255,255,0.04)'
                  return (
                    <div key={i} style={{
                      width: '100%',
                      aspectRatio: '1',
                      borderRadius: '2px',
                      background: color,
                    }} />
                  )
                })}
              </div>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  marginTop: '14px',
                  fontSize: '11px',
                  fontWeight: '600',
                  color: 'rgba(255,255,255,0.4)',
                  letterSpacing: '0.04em',
                  fontFamily: 'var(--font-display)',
                }}
              >
                @mariorossi
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                </svg>
              </a>
            </BentoCard>
          </div>
        </div>
      </section>

      {/* MARQUEE SECTION */}
      <section style={{
        padding: '20px 0',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        overflow: 'hidden',
        marginBottom: '0',
      }}>
        <div style={{
          display: 'flex',
          animation: 'marquee 20s linear infinite',
          whiteSpace: 'nowrap',
        }}>
          {[...Array(2)].map((_, di) => (
            <div key={di} style={{ display: 'flex', gap: '40px', paddingRight: '40px' }}>
              {['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'AWS', 'GraphQL', 'Python', 'Redis', 'Kubernetes'].map((tech, i) => (
                <span key={`${di}-${i}`} style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '13px',
                  fontWeight: '600',
                  color: i % 3 === 0 ? 'var(--orange)' : 'rgba(255,255,255,0.2)',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}>
                  {tech}
                  <span style={{ marginLeft: '40px', color: 'rgba(255,255,255,0.08)' }}>◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @media (max-width: 900px) {
          .bento-grid > * { grid-column: span 12 !important; }
        }
      `}</style>
    </main>
  )
}
