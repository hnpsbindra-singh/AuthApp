import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../services/api'
import AuthLayout from '../components/AuthLayout'
import { FormCard, Field, Input, Button, Alert, Divider } from '../components/UI'

export default function ForgotPassword() {
  const [step, setStep] = useState('request') // 'request' | 'reset'
  const [username, setUsername] = useState('')
  const [form, setForm] = useState({ otp: '', newpassword: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  async function handleRequest(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await api.sendResetOtp(username)
      setStep('reset')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleReset(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await api.resetPassword(username, form.otp, form.newpassword)
      navigate('/login?reset=1')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (step === 'reset') {
    return (
      <AuthLayout
        title="Reset password"
        subtitle={`Enter the code we sent to the address linked to ${username}`}
      >
        <FormCard>
          <form onSubmit={handleReset}>
            <Field label="OTP code">
              <Input
                value={form.otp}
                onChange={set('otp')}
                placeholder="123456"
                autoFocus
                required
                style={{ fontFamily: 'var(--mono)', letterSpacing: '0.15em', fontSize: '18px' }}
              />
            </Field>

            <Field label="New password">
              <Input
                type="password"
                value={form.newpassword}
                onChange={set('newpassword')}
                placeholder="••••••••"
                autoComplete="new-password"
                required
              />
            </Field>

            <div style={{ marginBottom: '1.2rem' }}>
              <Alert message={error} type="error" />
            </div>

            <Button type="submit" loading={loading}>Reset password</Button>
          </form>

          <Divider />

          <p style={{ fontSize: '13px', color: 'var(--text-muted)', textAlign: 'center' }}>
            Didn't get a code?{' '}
            <button
              onClick={() => { setStep('request'); setError('') }}
              style={{ fontSize: '13px', textDecoration: 'underline', textUnderlineOffset: '3px', color: 'var(--text-secondary)', background: 'none', border: 'none', cursor: 'pointer' }}
            >
              Try again
            </button>
          </p>
        </FormCard>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout title="Forgot password" subtitle="Enter your username and we'll send a reset code">
      <FormCard>
        <form onSubmit={handleRequest}>
          <Field label="Username">
            <Input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="your_username"
              autoComplete="username"
              autoFocus
              required
            />
          </Field>

          <div style={{ marginBottom: '1.2rem' }}>
            <Alert message={error} type="error" />
          </div>

          <Button type="submit" loading={loading}>Send reset code</Button>
        </form>

        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', textAlign: 'center', marginTop: '1.2rem' }}>
          <Link to="/login">Back to sign in</Link>
        </p>
      </FormCard>
    </AuthLayout>
  )
}
