import { useEffect, useState } from 'react'
import BentoCard from '../components/BentoCard'

const experience = [
  {
    role: 'Senior Full-Stack Developer',
    company: 'TechCorp S.r.l.',
    period: '2022 — Presente',
    desc: 'Lead dello sviluppo frontend e backend per una piattaforma SaaS B2B con 10k+ utenti. React, Node.js, PostgreSQL, AWS.',
    color: 'var(--orange)',
  },
  {
    role: 'Frontend Developer',
    company: 'Startup XYZ',
    period: '2020 — 2022',
    desc: 'Sviluppo di interfacce React performanti e accessibili. Integrazione con API REST e GraphQL. CI/CD con GitHub Actions.',
    color: 'rgba(255,255,255,0.5)',
  },
  {
    role: 'Junior Web Developer',
    company: 'Agenzia Web ABC',
    period: '2018 — 2020',
    desc: 'Sviluppo di siti web e e-commerce con WordPress, PHP e JavaScript. Prima esperienza con React.',
    color: 'rgba(255,255,255,0.3)',
  },
]

const values = [
  { icon: '⚡', title: 'Performance', desc: 'Ogni millisecondo conta. Ottimizzazione ossessiva del codice e delle risorse.' },
  { icon: '🎨', title: 'Design-Driven', desc: 'Il codice deve essere bello da leggere quanto le UI da usare.' },
  { icon: '🔧', title: 'Clean Code', desc: 'SOLID principles, test-driven, documentazione sempre aggiornata.' },
  { icon: '🤝', title: 'Teamwork', desc: 'La comunicazione chiara è l\'ingrediente segreto dei migliori team.' },
]

export default function About() {
  const [loaded, setLoaded] = useState(false)
  useEffect(() => { setTimeout(() => setLoaded(true), 100) }, [])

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
          }}>Chi sono</div>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(36px, 6vw, 72px)',
            fontWeight: '800',
            letterSpacing: '-0.04em',
            lineHeight: '1',
            marginBottom: '24px',
          }}>
            Code, caffè e<br />
            <span style={{ color: 'var(--orange)' }}>buona musica.</span>
          </h1>
          <p style={{
            fontSize: '16px',
            color: 'rgba(255,255,255,0.45)',
            maxWidth: '560px',
            lineHeight: '1.8',
            fontWeight: '300',
          }}>
            Sono Mario Rossi, un full-stack developer con base a Milano.
            Ho iniziato a programmare a 16 anni, e da allora non ho mai smesso.
            Mi piace costruire cose che funzionano, che scalano e che le persone amano usare.
          </p>
        </div>

        {/* Values grid */}
        <div
          className={loaded ? 'animate-fade-up delay-200' : 'opacity-0'}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: '16px',
            marginBottom: '64px',
          }}
        >
          {values.map((v) => (
            <BentoCard key={v.title} style={{ padding: '28px' }}>
              <div style={{ fontSize: '28px', marginBottom: '12px' }}>{v.icon}</div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontWeight: '700',
                fontSize: '15px',
                color: 'white',
                marginBottom: '8px',
              }}>{v.title}</div>
              <p style={{
                fontSize: '13px',
                color: 'rgba(255,255,255,0.4)',
                lineHeight: '1.6',
                fontWeight: '300',
              }}>{v.desc}</p>
            </BentoCard>
          ))}
        </div>

        {/* Experience */}
        <div className={loaded ? 'animate-fade-up delay-300' : 'opacity-0'}>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: '11px',
            fontWeight: '600',
            color: 'rgba(255,255,255,0.3)',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom: '32px',
          }}>Esperienza</div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            {experience.map((exp, i) => (
              <div
                key={i}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '180px 1fr',
                  gap: '32px',
                  padding: '28px 0',
                  borderBottom: '1px solid var(--border)',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.paddingLeft = '12px' }}
                onMouseLeave={e => { e.currentTarget.style.paddingLeft = '0' }}
              >
                <div>
                  <div style={{
                    fontSize: '11px',
                    color: 'rgba(255,255,255,0.3)',
                    fontWeight: '400',
                    letterSpacing: '0.02em',
                    marginBottom: '6px',
                  }}>{exp.period}</div>
                  <div style={{
                    fontSize: '13px',
                    color: exp.color,
                    fontWeight: '600',
                    fontFamily: 'var(--font-display)',
                  }}>{exp.company}</div>
                </div>
                <div>
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: '700',
                    fontSize: '16px',
                    color: 'white',
                    marginBottom: '8px',
                    letterSpacing: '-0.01em',
                  }}>{exp.role}</div>
                  <p style={{
                    fontSize: '13px',
                    color: 'rgba(255,255,255,0.4)',
                    lineHeight: '1.7',
                    fontWeight: '300',
                  }}>{exp.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className={loaded ? 'animate-fade-up delay-400' : 'opacity-0'} style={{ marginTop: '64px' }}>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: '11px',
            fontWeight: '600',
            color: 'rgba(255,255,255,0.3)',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom: '32px',
          }}>Formazione</div>
          <BentoCard style={{ padding: '28px 32px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'center', gap: '16px' }}>
              <div>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: '700',
                  fontSize: '16px',
                  color: 'white',
                  marginBottom: '4px',
                }}>Laurea Triennale in Informatica</div>
                <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', fontWeight: '300' }}>
                  Università degli Studi di Milano • 2018
                </div>
              </div>
              <div style={{
                padding: '4px 12px',
                borderRadius: '100px',
                background: 'rgba(255,69,0,0.1)',
                border: '1px solid rgba(255,69,0,0.2)',
                fontSize: '11px',
                color: 'var(--orange)',
                fontWeight: '600',
                fontFamily: 'var(--font-display)',
                letterSpacing: '0.04em',
              }}>110/110</div>
            </div>
          </BentoCard>
        </div>
      </section>
    </main>
  )
}
