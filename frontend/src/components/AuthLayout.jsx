const layoutStyle = {
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '2rem 1rem',
}

const logoStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  marginBottom: '2rem',
}

const dotStyle = {
  width: '28px',
  height: '28px',
  borderRadius: '50%',
  background: 'var(--accent)',
  flexShrink: 0,
}

const brandStyle = {
  fontSize: '17px',
  fontWeight: 500,
  letterSpacing: '-0.01em',
  color: 'var(--text-primary)',
}

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div style={layoutStyle}>
      <div style={logoStyle}>
        <div style={dotStyle} />
        <span style={brandStyle}>AuthApp</span>
      </div>

      <div style={{ width: '100%', maxWidth: '400px' }}>
        {(title || subtitle) && (
          <div style={{ marginBottom: '1.5rem' }}>
            {title && (
              <h1 style={{ fontSize: '22px', fontWeight: 500, letterSpacing: '-0.02em', marginBottom: '4px' }}>
                {title}
              </h1>
            )}
            {subtitle && (
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{subtitle}</p>
            )}
          </div>
        )}
        {children}
      </div>
    </div>
  )
}
