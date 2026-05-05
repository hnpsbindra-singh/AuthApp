const BASE = '/api'

function getToken() {
  return localStorage.getItem('jwt_token')
}

function authHeaders() {
  const token = getToken()
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  }
}

async function handle(res) {
  const text = await res.text()
  if (!res.ok) {
    throw new Error(text || `Error ${res.status}`)
  }
  try {
    return JSON.parse(text)
  } catch {
    return text
  }
}

export const api = {
  register: (name, username, password) =>
    fetch(`${BASE}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ Name: name, username, password }),
    }).then(handle),

  login: (username, password) =>
    fetch(`${BASE}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    }).then(handle),

  sendOtp: (username) =>
    fetch(`${BASE}/send-otp?username=${encodeURIComponent(username)}`, {
      method: 'POST',
      headers: authHeaders(),
    }).then(handle),

  verifyOtp: (username, otp) =>
    fetch(`${BASE}/verify-otp?username=${encodeURIComponent(username)}&otp=${encodeURIComponent(otp)}`, {
      method: 'POST',
      headers: authHeaders(),
    }).then(handle),

  sendResetOtp: (username) =>
    fetch(`${BASE}/send-reset-otp?username=${encodeURIComponent(username)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    }).then(handle),

  resetPassword: (username, OTP, newpassword) =>
    fetch(`${BASE}/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, OTP, newpassword }),
    }).then(handle),
}
