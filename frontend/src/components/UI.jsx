import { useState } from 'react'

const base = {
  radius: 'var(--radius)',
  radiusSm: 'var(--radius-sm)',
}

/* ---------- FormCard ---------- */
export function FormCard({ children, style }) {
  return (
    <div
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: base.radius,
        padding: '2rem',
        width: '100%',
        maxWidth: '400px',
        ...style,
      }}
    >
      {children}
    </div>
  )
}

/* ---------- Field ---------- */
export function Field({ label, error, children }) {
  return (
    <div style={{ marginBottom: '1.2rem' }}>
      {label && (
        <label
          style={{
            display: 'block',
            fontSize: '13px',
            fontWeight: 500,
            color: 'var(--text-secondary)',
            marginBottom: '6px',
          }}
        >
          {label}
        </label>
      )}

      {children}

      {error && (
        <div style={{ color: 'var(--danger)', fontSize: '12px', marginTop: '6px' }}>
          {error}
        </div>
      )}
    </div>
  )
}

/* ---------- Input ---------- */
export function Input({
  type = 'text',
  error,
  disabled,
  ...props
}) {
  const [focused, setFocused] = useState(false)

  const getBorder = () => {
    if (error) return 'var(--danger)'
    if (focused) return 'var(--border-strong)'
    return 'var(--border)'
  }

  return (
    <input
      type={type}
      disabled={disabled}
      style={{
        width: '100%',
        padding: '10px 12px',
        border: `1px solid ${getBorder()}`,
        borderRadius: base.radiusSm,
        background: disabled ? 'var(--bg-muted)' : 'var(--bg)',
        color: 'var(--text-primary)',
        fontSize: '15px',
        outline: 'none',
        transition: 'all 150ms ease',
        opacity: disabled ? 0.6 : 1,
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      {...props}
    />
  )
}

/* ---------- Button ---------- */
export function Button({
  children,
  loading,
  variant = 'primary',
  size = 'md',
  disabled,
  ...props
}) {
  const variants = {
    primary: {
      background: 'var(--accent)',
      color: '#fff',
      border: 'none',
    },
    secondary: {
      background: 'transparent',
      color: 'var(--text-primary)',
      border: '1px solid var(--border)',
    },
    danger: {
      background: 'var(--danger)',
      color: '#fff',
      border: 'none',
    },
  }

  const sizes = {
    sm: { padding: '8px 12px', fontSize: '13px' },
    md: { padding: '11px 16px', fontSize: '15px' },
    lg: { padding: '14px 18px', fontSize: '16px' },
  }

  return (
    <button
      disabled={loading || disabled}
      style={{
        width: '100%',
        borderRadius: base.radiusSm,
        cursor: 'pointer',
        fontWeight: 500,
        transition: 'all 150ms ease',
        opacity: loading || disabled ? 0.6 : 1,
        ...variants[variant],
        ...sizes[size],
      }}
      {...props}
    >
      {loading ? 'Please wait…' : children}
    </button>
  )
}

/* ---------- Alert ---------- */
export function Alert({ children, type = 'error' }) {
  if (!children) return null

  const styles = {
    error: {
      background: 'var(--danger-bg)',
      color: 'var(--danger)',
      border: '1px solid #f5c6c2',
    },
    success: {
      background: 'var(--success-bg)',
      color: 'var(--success)',
      border: '1px solid #b2d9c3',
    },
  }

  return (
    <div
      style={{
        padding: '10px 14px',
        borderRadius: base.radiusSm,
        fontSize: '14px',
        marginBottom: '1rem',
        ...styles[type],
      }}
    >
      {children}
    </div>
  )
}

/* ---------- Divider ---------- */
export function Divider({ label }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        margin: '1.2rem 0',
      }}
    >
      <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
      {label && (
        <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
          {label}
        </span>
      )}
      <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
    </div>
  )
}