import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../services/api'
import { useAuth } from '../context/AuthContext'
import AuthLayout from '../components/AuthLayout'
import { FormCard, Field, Input, Button, Alert } from '../components/UI'

export default function Login() {
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const token = await api.login(form.username, form.password)
      login(token, form.username)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to continue">
      <FormCard>
        <form onSubmit={handleSubmit}>
          <Field label="Username">
            <Input
              value={form.username}
              onChange={set('username')}
              placeholder="your_username"
              autoComplete="username"
              required
            />
          </Field>

          <Field label="Password">
            <Input
              type="password"
              value={form.password}
              onChange={set('password')}
              placeholder="••••••••"
              autoComplete="current-password"
              required
            />
          </Field>

          <div style={{ marginBottom: '1.2rem' }}>
            <Alert message={error} type="error" />
          </div>

          <Button type="submit" loading={loading}>
            Sign in
          </Button>
        </form>

        <div style={{ marginTop: '1.2rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', textAlign: 'center' }}>
            <Link to="/forgot-password">Forgot password?</Link>
          </p>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', textAlign: 'center' }}>
            No account? <Link to="/register">Create one</Link>
          </p>
        </div>
      </FormCard>
    </AuthLayout>
  )
}
