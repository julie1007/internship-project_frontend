import { useState, useEffect } from 'react';
import { bugsAPI } from '../utils/api';
import './PageStyles.css';

export default function DashboardPage() {
  const [bugs, setBugs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedBug, setSelectedBug] = useState(null);
  const [commentText, setCommentText] = useState('');
  const [newBug, setNewBug] = useState({
    title: '',
    description: '',
    severity: 'Medium',
    priority: 'Medium',
  });

  useEffect(() => {
    fetchBugs();
  }, []);

  const fetchBugs = async () => {
    try {
      const response = await bugsAPI.getAllBugs();
      setBugs(response.data.data);
    } catch (error) {
      console.error('Error fetching bugs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateBug = async (e) => {
    e.preventDefault();
    try {
      await bugsAPI.createBug(newBug);
      setNewBug({
        title: '',
        description: '',
        severity: 'Medium',
        priority: 'Medium',
      });
      setShowCreateForm(false);
      fetchBugs();
    } catch (error) {
      console.error('Error creating bug:', error);
    }
  };

  const handleStatusChange = async (bugId, newStatus) => {
    try {
      await bugsAPI.updateBug(bugId, { status: newStatus });
      fetchBugs();
    } catch (error) {
      console.error('Error updating bug:', error);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!selectedBug || !commentText.trim()) return;

    try {
      await bugsAPI.addComment(selectedBug._id, { text: commentText });
      setCommentText('');
      setSelectedBug(null);
      fetchBugs();
    } catch (error) {
      console.error('Error adding comment:', error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Open': return 'status-open';
      case 'In Progress': return 'status-progress';
      case 'Resolved': return 'status-resolved';
      case 'Closed': return 'status-closed';
      default: return '';
    }
  };

  if (loading) {
    return <div className="page-shell"><div className="loading">Loading...</div></div>;
  }

  return (
    <main className="page-shell">
      <div className="page-inner">
        <div className="dashboard-header">
          <h1>Bug Dashboard</h1>
          <button
            className="primary-button"
            onClick={() => setShowCreateForm(!showCreateForm)}
          >
            {showCreateForm ? 'Cancel' : 'Create New Bug'}
          </button>
        </div>

        {showCreateForm && (
          <div className="create-bug-form">
            <h2>Create New Bug</h2>
            <form onSubmit={handleCreateBug}>
              <label>
                Title
                <input
                  type="text"
                  value={newBug.title}
                  onChange={(e) => setNewBug({...newBug, title: e.target.value})}
                  required
                />
              </label>
              <label>
                Description
                <textarea
                  value={newBug.description}
                  onChange={(e) => setNewBug({...newBug, description: e.target.value})}
                  required
                />
              </label>
              <label>
                Severity
                <select
                  value={newBug.severity}
                  onChange={(e) => setNewBug({...newBug, severity: e.target.value})}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
              </label>
              <label>
                Priority
                <select
                  value={newBug.priority}
                  onChange={(e) => setNewBug({...newBug, priority: e.target.value})}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </label>
              <button type="submit" className="primary-button">Create Bug</button>
            </form>
          </div>
        )}

        <div className="bugs-grid">
          {bugs.map((bug) => (
            <div key={bug._id} className="bug-card">
              <div className="bug-header">
                <h3>{bug.title}</h3>
                <select
                  value={bug.status}
                  onChange={(e) => handleStatusChange(bug._id, e.target.value)}
                  className={`status-select ${getStatusColor(bug.status)}`}
                >
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>
              <p className="bug-description">{bug.description}</p>
              <div className="bug-meta">
                <span>Severity: {bug.severity}</span>
                <span>Priority: {bug.priority}</span>
                <span>Reported by: {bug.reportedBy}</span>
              </div>
              {bug.assignedTo && (
                <div className="bug-assigned">Assigned to: {bug.assignedTo}</div>
              )}
              {bug.comments && bug.comments.length > 0 && (
                <div className="bug-comments">
                  <h4>Comments ({bug.comments.length})</h4>
                  {bug.comments.map((comment, index) => (
                    <div key={index} className="comment">
                      <strong>{comment.author}:</strong> {comment.text}
                      <small>({new Date(comment.createdAt).toLocaleDateString()})</small>
                    </div>
                  ))}
                </div>
              )}
              <button
                className="comment-btn"
                onClick={() => setSelectedBug(bug)}
              >
                Add Comment
              </button>
            </div>
          ))}
        </div>

        {selectedBug && (
          <div className="modal-overlay" onClick={() => setSelectedBug(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h3>Add Comment to "{selectedBug.title}"</h3>
              <form onSubmit={handleAddComment}>
                <textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Enter your comment..."
                  required
                />
                <div className="modal-actions">
                  <button type="button" onClick={() => setSelectedBug(null)}>Cancel</button>
                  <button type="submit" className="primary-button">Add Comment</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}