import { useEffect, useState } from 'react'
import BentoCard from '../components/BentoCard'

const socials = [
  {
    name: 'GitHub',
    handle: '@mariorossi',
    link: 'https://github.com',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
      </svg>
    ),
    color: 'rgba(255,255,255,0.7)',
    bg: 'rgba(255,255,255,0.05)',
  },
  {
    name: 'LinkedIn',
    handle: 'Mario Rossi',
    link: 'https://linkedin.com',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
    color: '#0077b5',
    bg: 'rgba(0,119,181,0.08)',
  },
  {
    name: 'Twitter / X',
    handle: '@mariodev',
    link: 'https://twitter.com',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.632zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
    color: 'rgba(255,255,255,0.7)',
    bg: 'rgba(255,255,255,0.05)',
  },
]

export default function Contact() {
  const [loaded, setLoaded] = useState(false)
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [focused, setFocused] = useState(null)

  useEffect(() => { setTimeout(() => setLoaded(true), 100) }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    // In produzione, collegare a un servizio email (EmailJS, Formspree, ecc.)
    setTimeout(() => setSubmitted(true), 400)
  }

  const inputStyle = (name) => ({
    width: '100%',
    background: focused === name ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.02)',
    border: `1px solid ${focused === name ? 'rgba(255,69,0,0.4)' : 'rgba(255,255,255,0.08)'}`,
    borderRadius: '12px',
    padding: '14px 16px',
    color: 'white',
    fontFamily: 'var(--font-body)',
    fontSize: '14px',
    fontWeight: '300',
    outline: 'none',
    transition: 'all 0.2s ease',
    resize: 'none',
  })

  return (
    <main style={{ paddingTop: '72px', minHeight: '100vh' }}>
      <section style={{ padding: '80px 32px', maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header */}
        <div className={loaded ? 'animate-fade-up' : 'opacity-0'} style={{ marginBottom: '64px' }}>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: '11px',
            fontWeight: '600',
            color: 'var(--orange)',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom: '16px',
          }}>Contatti</div>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(36px, 6vw, 72px)',
            fontWeight: '800',
            letterSpacing: '-0.04em',
            lineHeight: '1',
          }}>
            Parliamoci.
          </h1>
        </div>

        {/* Bento Grid Layout */}
        <div
          className={loaded ? 'animate-fade-up delay-200' : 'opacity-0'}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '16px',
          }}
        >

          {/* FORM - large */}
          <BentoCard style={{ gridColumn: 'span 7', padding: '36px' }} glow>
            {submitted ? (
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '300px',
                gap: '16px',
                textAlign: 'center',
              }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  background: 'rgba(74,222,128,0.12)',
                  border: '1px solid rgba(74,222,128,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  animation: 'fadeIn 0.5s ease',
                }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <div>
                  <h3 style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: '700',
                    fontSize: '20px',
                    color: 'white',
                    marginBottom: '8px',
                  }}>Messaggio inviato!</h3>
                  <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.4)', fontWeight: '300' }}>
                    Ti rispondo entro 24 ore. 🤙
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '11px',
                    fontWeight: '600',
                    color: 'rgba(255,255,255,0.3)',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    marginBottom: '24px',
                  }}>Inviami un messaggio</div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: '500', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.06em', display: 'block', marginBottom: '8px' }}>
                      NOME
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Mario Rossi"
                      value={formState.name}
                      onChange={e => setFormState(s => ({ ...s, name: e.target.value }))}
                      onFocus={() => setFocused('name')}
                      onBlur={() => setFocused(null)}
                      style={inputStyle('name')}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: '500', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.06em', display: 'block', marginBottom: '8px' }}>
                      EMAIL
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="mario@email.com"
                      value={formState.email}
                      onChange={e => setFormState(s => ({ ...s, email: e.target.value }))}
                      onFocus={() => setFocused('email')}
                      onBlur={() => setFocused(null)}
                      style={inputStyle('email')}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ fontSize: '11px', fontWeight: '500', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.06em', display: 'block', marginBottom: '8px' }}>
                    MESSAGGIO
                  </label>
                  <textarea
                    required
                    placeholder="Ciao Mario, volevo parlarti di..."
                    rows={5}
                    value={formState.message}
                    onChange={e => setFormState(s => ({ ...s, message: e.target.value }))}
                    onFocus={() => setFocused('message')}
                    onBlur={() => setFocused(null)}
                    style={inputStyle('message')}
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    padding: '16px 32px',
                    borderRadius: '100px',
                    background: 'var(--orange)',
                    color: 'white',
                    fontFamily: 'var(--font-display)',
                    fontWeight: '700',
                    fontSize: '14px',
                    letterSpacing: '0.04em',
                    transition: 'all 0.2s ease',
                    alignSelf: 'flex-start',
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
                  Invia Messaggio
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                </button>
              </form>
            )}
          </BentoCard>

          {/* Right column - info cards */}
          <div style={{ gridColumn: 'span 5', display: 'flex', flexDirection: 'column', gap: '16px' }}>

            {/* Email */}
            <BentoCard style={{ padding: '24px 28px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '10px',
                    background: 'var(--orange-dim)',
                    border: '1px solid rgba(255,69,0,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--orange)',
                  }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', marginBottom: '3px', letterSpacing: '0.06em', fontWeight: '500' }}>EMAIL</div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: '600', fontSize: '14px', color: 'white' }}>
                      mario@email.com
                    </div>
                  </div>
                </div>
                <a
                  href="mailto:mario@email.com"
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.06)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'rgba(255,255,255,0.4)',
                    transition: 'all 0.2s ease',
                    flexShrink: 0,
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'var(--orange)'
                    e.currentTarget.style.color = 'white'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.06)'
                    e.currentTarget.style.color = 'rgba(255,255,255,0.4)'
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                </a>
              </div>
            </BentoCard>

            {/* Available for work */}
            <BentoCard style={{ padding: '24px 28px', background: 'rgba(255,69,0,0.06)', borderColor: 'rgba(255,69,0,0.15)' }} hover={false}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <span style={{
                  width: '8px', height: '8px', borderRadius: '50%',
                  background: '#4ade80',
                  boxShadow: '0 0 10px #4ade80',
                  animation: 'blink 2s infinite',
                }} />
                <span style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: '700',
                  fontSize: '13px',
                  color: 'white',
                }}>Disponibile da subito</span>
              </div>
              <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.45)', lineHeight: '1.6', fontWeight: '300' }}>
                Aperto a posizioni full-time e contratti freelance. Preferisco ruoli full-stack o frontend senior.
              </p>
            </BentoCard>

            {/* Location & timezone */}
            <BentoCard style={{ padding: '24px 28px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '12px' }}>
                <div style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '10px',
                  background: 'rgba(255,255,255,0.04)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                }}>🗺️</div>
                <div>
                  <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', marginBottom: '3px', letterSpacing: '0.06em', fontWeight: '500' }}>POSIZIONE</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: '600', fontSize: '14px', color: 'white' }}>
                    Milano, Italia (CET)
                  </div>
                </div>
              </div>
              <div style={{
                padding: '10px 14px',
                borderRadius: '8px',
                background: 'rgba(255,255,255,0.04)',
                fontSize: '12px',
                color: 'rgba(255,255,255,0.4)',
                fontWeight: '300',
              }}>
                🌍 Remote friendly • Disponibile per relocation EU
              </div>
            </BentoCard>

            {/* Socials */}
            <BentoCard style={{ padding: '24px 28px' }}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '11px',
                fontWeight: '600',
                color: 'rgba(255,255,255,0.3)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '16px',
              }}>Social</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {socials.map(social => (
                  <a
                    key={social.name}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '10px 12px',
                      borderRadius: '10px',
                      background: social.bg,
                      transition: 'all 0.2s ease',
                      color: social.color,
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.06)'
                      e.currentTarget.style.transform = 'translateX(4px)'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = social.bg
                      e.currentTarget.style.transform = 'translateX(0)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      {social.icon}
                      <div>
                        <div style={{ fontFamily: 'var(--font-display)', fontWeight: '600', fontSize: '13px', color: 'white' }}>
                          {social.name}
                        </div>
                        <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)', fontWeight: '300' }}>
                          {social.handle}
                        </div>
                      </div>
                    </div>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2.5">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </a>
                ))}
              </div>
            </BentoCard>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        input::placeholder, textarea::placeholder {
          color: rgba(255,255,255,0.2);
        }
        @media (max-width: 768px) {
          .contact-grid > * { grid-column: span 12 !important; }
        }
      `}</style>
    </main>
  )
}
