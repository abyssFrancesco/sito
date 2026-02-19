import { useEffect, useState } from 'react'
import BentoCard from '../components/BentoCard'

const projects = [
  {
    title: 'E-Commerce Platform',
    desc: 'Piattaforma e-commerce scalabile con Next.js, Stripe e PostgreSQL. Gestisce 500+ ordini al giorno.',
    tags: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL', 'Redis'],
    status: 'Production',
    statusColor: '#4ade80',
    link: '#',
    github: '#',
    featured: true,
    year: '2024',
  },
  {
    title: 'Real-Time Dashboard',
    desc: 'Dashboard analytics in tempo reale con WebSocket, React e D3.js. Visualizza 1M+ eventi al giorno.',
    tags: ['React', 'Node.js', 'WebSocket', 'D3.js', 'InfluxDB'],
    status: 'Production',
    statusColor: '#4ade80',
    link: '#',
    github: '#',
    featured: true,
    year: '2023',
  },
  {
    title: 'AI Content Generator',
    desc: 'Tool per la generazione di contenuti marketing con OpenAI GPT-4 e un editor collaborativo.',
    tags: ['Python', 'FastAPI', 'OpenAI', 'React', 'WebSocket'],
    status: 'Beta',
    statusColor: '#facc15',
    link: '#',
    github: '#',
    featured: false,
    year: '2024',
  },
  {
    title: 'DevOps CLI Tool',
    desc: 'CLI open source per automatizzare deployment su Kubernetes. 200+ star su GitHub.',
    tags: ['Go', 'Kubernetes', 'Docker', 'CLI'],
    status: 'Open Source',
    statusColor: 'var(--orange)',
    link: '#',
    github: '#',
    featured: false,
    year: '2023',
  },
  {
    title: 'Mobile Fitness App',
    desc: 'App React Native per il tracking dell\'allenamento con ML per il riconoscimento degli esercizi.',
    tags: ['React Native', 'TensorFlow.js', 'Firebase', 'TypeScript'],
    status: 'App Store',
    statusColor: '#818cf8',
    link: '#',
    github: '#',
    featured: false,
    year: '2022',
  },
  {
    title: 'Open Source UI Library',
    desc: 'Libreria di componenti React accessibili e performanti. 500+ npm downloads/week.',
    tags: ['React', 'TypeScript', 'Storybook', 'Jest', 'CSS Modules'],
    status: 'Open Source',
    statusColor: 'var(--orange)',
    link: '#',
    github: '#',
    featured: false,
    year: '2022',
  },
]

const Tag = ({ tag }) => (
  <span style={{
    display: 'inline-flex',
    alignItems: 'center',
    padding: '3px 8px',
    borderRadius: '100px',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.08)',
    fontSize: '10px',
    fontWeight: '500',
    color: 'rgba(255,255,255,0.5)',
    letterSpacing: '0.02em',
    fontFamily: 'var(--font-body)',
  }}>{tag}</span>
)

export default function Projects() {
  const [loaded, setLoaded] = useState(false)
  const [filter, setFilter] = useState('Tutti')

  useEffect(() => { setTimeout(() => setLoaded(true), 100) }, [])

  const filters = ['Tutti', 'Production', 'Open Source', 'Beta']

  const filtered = filter === 'Tutti'
    ? projects
    : projects.filter(p => p.status === filter)

  return (
    <main style={{ paddingTop: '72px', minHeight: '100vh' }}>
      <section style={{ padding: '80px 32px', maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header */}
        <div className={loaded ? 'animate-fade-up' : 'opacity-0'} style={{ marginBottom: '48px' }}>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: '11px',
            fontWeight: '600',
            color: 'var(--orange)',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom: '16px',
          }}>Portfolio</div>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(36px, 6vw, 72px)',
            fontWeight: '800',
            letterSpacing: '-0.04em',
            lineHeight: '1',
            marginBottom: '24px',
          }}>
            Cose che<br />
            <span style={{ color: 'var(--orange)' }}>ho costruito.</span>
          </h1>
          <p style={{
            fontSize: '15px',
            color: 'rgba(255,255,255,0.4)',
            maxWidth: '480px',
            lineHeight: '1.7',
            fontWeight: '300',
          }}>
            Una selezione dei miei progetti più significativi, sia professionali che personali.
          </p>
        </div>

        {/* Filters */}
        <div
          className={loaded ? 'animate-fade-up delay-100' : 'opacity-0'}
          style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '40px' }}
        >
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: '8px 18px',
                borderRadius: '100px',
                border: '1px solid',
                borderColor: filter === f ? 'var(--orange)' : 'rgba(255,255,255,0.1)',
                background: filter === f ? 'rgba(255,69,0,0.12)' : 'rgba(255,255,255,0.04)',
                color: filter === f ? 'var(--orange)' : 'rgba(255,255,255,0.5)',
                fontFamily: 'var(--font-display)',
                fontWeight: '600',
                fontSize: '12px',
                letterSpacing: '0.04em',
                transition: 'all 0.2s ease',
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div
          className={loaded ? 'animate-fade-up delay-200' : 'opacity-0'}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: '16px',
          }}
        >
          {filtered.map((project) => (
            <BentoCard
              key={project.title}
              glow={project.featured}
              style={{
                padding: '28px',
                display: 'flex',
                flexDirection: 'column',
                minHeight: '220px',
              }}
            >
              {/* Top */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '4px 10px',
                  borderRadius: '100px',
                  background: `${project.statusColor}15`,
                  border: `1px solid ${project.statusColor}30`,
                }}>
                  <span style={{
                    width: '5px', height: '5px', borderRadius: '50%',
                    background: project.statusColor,
                  }} />
                  <span style={{
                    fontSize: '10px',
                    fontWeight: '600',
                    color: project.statusColor,
                    fontFamily: 'var(--font-display)',
                    letterSpacing: '0.04em',
                  }}>{project.status}</span>
                </div>
                <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.2)', fontWeight: '400' }}>
                  {project.year}
                </span>
              </div>

              {/* Content */}
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontWeight: '700',
                fontSize: '18px',
                color: 'white',
                letterSpacing: '-0.02em',
                marginBottom: '10px',
              }}>{project.title}</h3>
              <p style={{
                fontSize: '13px',
                color: 'rgba(255,255,255,0.45)',
                lineHeight: '1.65',
                fontWeight: '300',
                flex: 1,
                marginBottom: '20px',
              }}>{project.desc}</p>

              {/* Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
                {project.tags.map(tag => <Tag key={tag} tag={tag} />)}
              </div>

              {/* Links */}
              <div style={{ display: 'flex', gap: '12px' }}>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '11px',
                    fontWeight: '600',
                    color: 'rgba(255,255,255,0.4)',
                    fontFamily: 'var(--font-display)',
                    letterSpacing: '0.04em',
                    transition: 'color 0.2s ease',
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = 'white'}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.4)'}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  GitHub
                </a>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '11px',
                    fontWeight: '600',
                    color: 'var(--orange)',
                    fontFamily: 'var(--font-display)',
                    letterSpacing: '0.04em',
                    transition: 'opacity 0.2s ease',
                  }}
                  onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
                  onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                >
                  Live Demo
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                </a>
              </div>
            </BentoCard>
          ))}
        </div>
      </section>
    </main>
  )
}
