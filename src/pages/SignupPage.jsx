import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import './PageStyles.css'

export default function SignupPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [role, setRole] = useState('developer')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    const result = await register({ name, email, phone, password, role })
    if (result.success) {
      navigate('/login')
    } else {
      setError(result.message)
    }
  }

  return (
    <main className="page-shell">
      <div className="page-inner">
        <section className="auth-block">
          <div className="auth-panel">
            <div className="panel-badge">Bug Tracking</div>
            <p className="eyebrow">Create workspace access</p>
            <h1>Start a cleaner bug workflow for the whole team.</h1>
            <p className="subtitle">
              Bring reporting, assignment, QA review, and release progress into one calm place.
            </p>
            <div className="feature-grid">
              <article className="feature-card">
                <strong>Fast</strong>
                <p>Set up access in a minute.</p>
              </article>
              <article className="feature-card">
                <strong>Clear</strong>
                <p>Separate roles without friction.</p>
              </article>
              <article className="feature-card">
                <strong>Ready</strong>
                <p>Move straight into tracking bugs.</p>
              </article>
            </div>
          </div>

          <div className="auth-card auth-card-panel">
            <button 
              className="back-button" 
              onClick={() => navigate(-1)}
              type="button"
            >
              ← Go back
            </button>
            <p className="form-small-label">Signup</p>
            <div className="form-header">
              <h2>Create your account</h2>
              <p>Set up your profile and join the bug tracking workspace.</p>
            </div>
            <form className="auth-form" onSubmit={handleSubmit}>
              {error && <div className="error-message">{error}</div>}
              <label>
                Full name
                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="First Name"
                  required
                />
              </label>
              <label>
                Email address
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </label>
              <label>
                Phone number
                <input
                  type="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="(123) 456-7890"
                  required
                />
              </label>
              <label>
                Select your role
                <select value={role} onChange={(event) => setRole(event.target.value)}>
                  <option value="developer">Developer</option>
                  <option value="qa">QA Engineer</option>
                  <option value="manager">Product Manager</option>
                </select>
              </label>
              <label>
                Password
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter password"
                  required
                />
              </label>
              <label>
                Confirm password
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  placeholder="Confirm password"
                  required
                />
              </label>
              <button className="primary-button" type="submit">
                Sign up
              </button>
            </form>
            <p className="form-note">
              Already have an account? <Link to="/login">Log in</Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
