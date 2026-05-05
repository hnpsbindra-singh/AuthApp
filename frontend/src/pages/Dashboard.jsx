import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const shell = {
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
}

const nav = {
  borderBottom: '1px solid var(--border)',
  background: 'var(--surface)',
  padding: '0 2rem',
  height: '56px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
}

const main = {
  flex: 1,
  padding: '3rem 2rem',
  maxWidth: '720px',
  margin: '0 auto',
  width: '100%',
}

const card = {
  background: 'var(--surface)',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius)',
  padding: '1.5rem',
  marginBottom: '1rem',
}

const badge = {
  display: 'inline-block',
  padding: '2px 10px',
  background: 'var(--accent-light)',
  border: '1px solid var(--border)',
  borderRadius: '100px',
  fontSize: '12px',
  fontWeight: 500,
  color: 'var(--text-secondary)',
  fontFamily: 'var(--mono)',
}

export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  const token = localStorage.getItem('jwt_token') || ''
  const preview = token ? `${token.slice(0, 28)}…` : '—'

  return (
    <div style={shell}>
      <nav style={nav}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'var(--accent)' }} />
          <span style={{ fontSize: '15px', fontWeight: 500 }}>AuthApp</span>
        </div>
        <button
          onClick={handleLogout}
          style={{
            fontSize: '14px',
            color: 'var(--text-secondary)',
            background: 'none',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-sm)',
            padding: '6px 14px',
            cursor: 'pointer',
          }}
        >
          Sign out
        </button>
      </nav>

      <main style={main}>
        <div style={{ marginBottom: '2.5rem' }}>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '4px' }}>Signed in as</p>
          <h1 style={{ fontSize: '26px', fontWeight: 500, letterSpacing: '-0.02em' }}>{user}</h1>
        </div>

        <div style={card}>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '10px', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Session</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>JWT token</span>
            <span style={badge}>{preview}</span>
          </div>
        </div>

        <div style={card}>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '10px', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Status</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#1a6b3c' }} />
            <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Authenticated</span>
          </div>
        </div>

        <div style={card}>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '10px', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase' }}>API base</p>
          <code style={{ fontSize: '13px', color: 'var(--text-secondary)', fontFamily: 'var(--mono)' }}>
            http://localhost:8080/api
          </code>
        </div>
      </main>
    </div>
  )
}
