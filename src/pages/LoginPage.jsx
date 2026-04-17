import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import './PageStyles.css'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    const result = await login({ email, password })
    if (result.success) {
      navigate('/dashboard')
    } else {
      setError(result.message)
    }
  }

  return (
    <main className="page-shell">
      <div className="page-inner">
        <section className="auth-block">
          <div className="auth-panel auth-panel-login">
            <div className="panel-badge">Bug Tracking</div>
            <p className="eyebrow">Login</p>
            <h1>Welcome back to BugTracker</h1>
            <p className="subtitle">
              Sign in to continue managing bugs, assigning fixes, and tracking release progress.
            </p>
            <div className="feature-grid">
              <article className="feature-card">
                <strong>Fast</strong>
                <p>Sign in quickly and get back to work.</p>
              </article>
              <article className="feature-card">
                <strong>Clear</strong>
                <p>Everything is organized in one place.</p>
              </article>
              <article className="feature-card">
                <strong>Secure</strong>
                <p>Your workspace is protected by strong login access.</p>
              </article>
            </div>
          </div>

          <div className="auth-card auth-card-login">
            <button 
              className="back-button" 
              onClick={() => navigate(-1)}
              type="button"
            >
              ← Go back
            </button>
            <div className="form-header">
              <p className="form-small-label">LOGIN</p>
              <h2>Sign in to your account</h2>
              <p>Enter your email and password to continue.</p>
            </div>
            <form className="auth-form" onSubmit={handleSubmit}>
              {error && <div className="error-message">{error}</div>}
              <label>
                <span className="sr-only">Email address</span>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Email address"
                  required
                />
              </label>
              <label>
                <span className="sr-only">Password</span>
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Password"
                  required
                />
              </label>
              <button className="primary-button" type="submit">
                Login
              </button>
            </form>
            <p className="form-note">
              New to BugTracker? <Link to="/signup">Create an account</Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
