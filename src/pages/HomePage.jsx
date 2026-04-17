import { Link } from 'react-router-dom'
import './PageStyles.css'

export default function HomePage() {
  return (
    <main className="page-shell home-page">
      <div className="page-inner">
        <section className="hero-block">
          <div className="hero-copy">
            <div className="panel-badge">Bug Tracking</div>
            <p className="eyebrow">Create workspace access</p>
            <h1>Start a cleaner bug workflow for the whole team.</h1>
            <p className="subtitle">
              Bring reporting, assignment, QA review, and release progress into one calm place.
            </p>
            <div className="hero-actions">
              <Link className="primary-button" to="/signup">
               Create Account
              </Link>
              <Link className="secondary-button" to="/login">
               Log in
              </Link>
            </div>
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

          <aside className="hero-card hero-card-large">
            <div className="hero-card-top">
              <span className="card-badge">Trusted for teams</span>
              <p>Organize issues with clarity and speed.</p>
            </div>
            <h2>Track bugs with a polished, modern experience.</h2>
            <ul>
              <li>Beautiful dashboards for every project</li>
              <li>Fast triage and assignment workflows</li>
              <li>Clear progress visibility across sprints</li>
            </ul>
          </aside>
        </section>
      </div>
    </main>
  )
}
