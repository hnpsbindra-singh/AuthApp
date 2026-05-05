import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../services/api'
import AuthLayout from '../components/AuthLayout'
import { FormCard, Field, Input, Button, Alert, Divider } from '../components/UI'

export default function Register() {
  const [step, setStep] = useState('register') // 'register' | 'verify'
  const [form, setForm] = useState({ name: '', username: '', password: '' })
  const [otp, setOtp] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  async function handleRegister(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await api.register(form.name, form.username, form.password)
      await api.sendOtp(form.username)
      setSuccess('Account created. Check your email for a verification code.')
      setStep('verify')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleVerify(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await api.verifyOtp(form.username, otp)
      navigate('/login?verified=1')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function resendOtp() {
    setError('')
    setLoading(true)
    try {
      await api.sendOtp(form.username)
      setSuccess('A new code has been sent.')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (step === 'verify') {
    return (
      <AuthLayout title="Verify your email" subtitle={`We sent a code to the address linked to ${form.username}`}>
        <FormCard>
          {success && <div style={{ marginBottom: '1rem' }}><Alert message={success} type="success" /></div>}
          <form onSubmit={handleVerify}>
            <Field label="Verification code">
              <Input
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="123456"
                autoFocus
                required
                style={{ fontFamily: 'var(--mono)', letterSpacing: '0.15em', fontSize: '18px' }}
              />
            </Field>

            <div style={{ marginBottom: '1.2rem' }}>
              <Alert message={error} type="error" />
            </div>

            <Button type="submit" loading={loading}>Verify email</Button>
          </form>

          <Divider />

          <Button variant="secondary" onClick={resendOtp} loading={loading}>
            Resend code
          </Button>
        </FormCard>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout title="Create account" subtitle="Get started in seconds">
      <FormCard>
        <form onSubmit={handleRegister}>
          <Field label="Full name">
            <Input
              value={form.name}
              onChange={set('name')}
              placeholder="Jane Doe"
              autoComplete="name"
              required
            />
          </Field>

          <Field label="Username">
            <Input
              value={form.username}
              onChange={set('username')}
              placeholder="jane_doe"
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
              autoComplete="new-password"
              required
            />
          </Field>

          <div style={{ marginBottom: '1.2rem' }}>
            <Alert message={error} type="error" />
          </div>

          <Button type="submit" loading={loading}>Create account</Button>
        </form>

        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', textAlign: 'center', marginTop: '1.2rem' }}>
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </FormCard>
    </AuthLayout>
  )
}
