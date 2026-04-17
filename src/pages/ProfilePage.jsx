import { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import './PageStyles.css'

export default function ProfilePage() {
  const { user } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('developer')
  const [isEditing, setIsEditing] = useState(false)

  useEffect(() => {
    if (user) {
      setName(user.name || '')
      setEmail(user.email || '')
      setRole(user.role || 'developer')
    }
  }, [user])

  const handleSave = () => {
    // TODO: Implement update user API
    setIsEditing(false)
  }

  const handleCancel = () => {
    if (user) {
      setName(user.name || '')
      setEmail(user.email || '')
      setRole(user.role || 'developer')
    }
    setIsEditing(false)
  }

  if (!user) {
    return (
      <main className="page-shell">
        <div className="page-inner">
          <p>Please log in to view your profile.</p>
        </div>
      </main>
    )
  }

  return (
    <main className="page-shell">
      <div className="page-inner">
        <section className="auth-block">
          <div className="auth-panel">
            <div className="panel-badge">Bug Tracking</div>
            <p className="eyebrow">User Profile</p>
            <h1>Your Account Details</h1>
            <p className="subtitle">
              View and manage your profile information.
            </p>
          </div>

          <div className="auth-card auth-card-panel">
            <p className="form-small-label">PROFILE</p>
            <div className="form-header">
              <h2>Account Information</h2>
              <p>Manage your personal details and role.</p>
            </div>
            <form className="auth-form">
              <label>
                Full name
                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  disabled={!isEditing}
                  required
                />
              </label>
              <label>
                Email address
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  disabled={!isEditing}
                  required
                />
              </label>
              <label>
                Role
                <select value={role} onChange={(event) => setRole(event.target.value)} disabled={!isEditing}>
                  <option value="developer">Developer</option>
                  <option value="qa">QA Engineer</option>
                  <option value="manager">Product Manager</option>
                </select>
              </label>
              {isEditing ? (
                <div className="profile-actions">
                  <button className="primary-button" type="button" onClick={handleSave}>
                    Save Changes
                  </button>
                  <button className="secondary-button" type="button" onClick={handleCancel}>
                    Cancel
                  </button>
                </div>
              ) : (
                <button className="primary-button" type="button" onClick={() => setIsEditing(true)}>
                  Edit Profile
                </button>
              )}
            </form>
          </div>
        </section>
      </div>
    </main>
  )
}
