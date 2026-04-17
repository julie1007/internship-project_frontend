import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import './PageStyles.css'

const initialAssignedBugs = [
  { id: 'BUG-1001', title: 'Sign-up form validation error', priority: 'High', status: 'In Progress' },
  { id: 'BUG-1004', title: 'Navbar visibility issue on mobile', priority: 'Medium', status: 'Open' },
  { id: 'BUG-1006', title: 'API timeout when creating ticket', priority: 'High', status: 'Open' },
]

const initialTasks = [
  { id: 'TASK-01', title: 'Review assigned bug reports', due: 'Today', progress: '45%' },
  { id: 'TASK-02', title: 'Update bug workflow docs', due: 'Tomorrow', progress: '20%' },
  { id: 'TASK-03', title: 'Prepare release notes', due: 'This week', progress: '10%' },
]

const initialWorkLog = [
  { date: 'Apr 16', activity: 'Commented on BUG-1001', duration: '30m' },
  { date: 'Apr 15', activity: 'Fixed styling on login page', duration: '1h' },
  { date: 'Apr 14', activity: 'Reviewed QA feedback for BUG-0987', duration: '45m' },
]

export default function DeveloperPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [activeSection, setActiveSection] = useState('Overview')

  const sectionData = {
    Overview: (
      <>
        <div className="developer-cards">
          <div className="developer-card">
            <h2>Assigned bugs</h2>
            <p>{initialAssignedBugs.length} active items assigned to you.</p>
          </div>
          <div className="developer-card">
            <h2>Pending tasks</h2>
            <p>{initialTasks.length} tasks waiting for action.</p>
          </div>
          <div className="developer-card">
            <h2>Work log</h2>
            <p>{initialWorkLog.length} recent updates captured.</p>
          </div>
        </div>
      </>
    ),
    'Assigned Bugs': (
      <div className="developer-section">
        <h2 className="section-title">Assigned Bugs</h2>
        <div className="developer-table">
          <div className="developer-table-row developer-table-head">
            <span>ID</span>
            <span>Title</span>
            <span>Priority</span>
            <span>Status</span>
          </div>
          {initialAssignedBugs.map((bug) => (
            <div key={bug.id} className="developer-table-row">
              <span>{bug.id}</span>
              <span>{bug.title}</span>
              <span>{bug.priority}</span>
              <span>{bug.status}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    'My Tasks': (
      <div className="developer-section">
        <h2 className="section-title">My Tasks</h2>
        <ul className="developer-list">
          {initialTasks.map((task) => (
            <li key={task.id} className="developer-item">
              <div>
                <strong>{task.title}</strong>
                <p>Due: {task.due}</p>
              </div>
              <span>{task.progress}</span>
            </li>
          ))}
        </ul>
      </div>
    ),
    'Work Log': (
      <div className="developer-section">
        <h2 className="section-title">Work Log</h2>
        <ul className="developer-list">
          {initialWorkLog.map((entry, index) => (
            <li key={index} className="developer-item">
              <div>
                <strong>{entry.activity}</strong>
                <p>{entry.date}</p>
              </div>
              <span>{entry.duration}</span>
            </li>
          ))}
        </ul>
      </div>
    ),
  }

  return (
    <main className="page-shell">
      <div className="page-inner developer-inner">
        <aside className="developer-sidebar">
          <div className="sidebar-brand">
            <span className="brand-mark">BT</span>
            <div>
              <p className="sidebar-label">Developer</p>
              <strong>{user?.name || 'Team Member'}</strong>
            </div>
          </div>

          <nav className="sidebar-nav">
            {['Overview', 'Assigned Bugs', 'My Tasks', 'Work Log'].map((section) => (
              <button
                key={section}
                className={`sidebar-link ${activeSection === section ? 'active' : ''}`}
                type="button"
                onClick={() => setActiveSection(section)}
              >
                {section}
              </button>
            ))}
          </nav>

          <div className="sidebar-footer">
            <p className="sidebar-footer-title">Status</p>
            <p className="sidebar-footer-body">Active developer workspace. Track bugs, updates, and assignments from one panel.</p>
          </div>
        </aside>

        <section className="developer-main">
          <button 
            className="back-button" 
            onClick={() => navigate('/')}
            type="button"
          >
            ← Back to Home
          </button>
          <div className="dev-main-header">
            <p className="eyebrow">Developer workspace</p>
            <h1>Welcome back, {user?.name || 'Developer'}</h1>
            <p className="subtitle">Your developer dashboard lets you review bugs, update status, and keep work flowing.</p>
          </div>

          {sectionData[activeSection]}
        </section>
      </div>
    </main>
  )
}
