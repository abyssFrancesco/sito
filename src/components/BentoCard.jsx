import { useState } from 'react'

export default function BentoCard({
  children,
  style = {},
  className = '',
  glow = false,
  hover = true,
}) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className={className}
      onMouseEnter={() => hover && setIsHovered(true)}
      onMouseLeave={() => hover && setIsHovered(false)}
      style={{
        background: 'var(--bg-card)',
        border: `1px solid ${isHovered ? 'var(--border-hover)' : 'var(--border)'}`,
        borderRadius: 'var(--radius-lg)',
        transition: 'all 0.35s ease',
        transform: isHovered && hover ? 'translateY(-2px)' : 'translateY(0)',
        boxShadow: isHovered && glow
          ? '0 0 40px rgba(255, 69, 0, 0.15)'
          : isHovered
          ? '0 20px 40px rgba(0,0,0,0.4)'
          : 'none',
        overflow: 'hidden',
        position: 'relative',
        ...style,
      }}
    >
      {children}
    </div>
  )
}
