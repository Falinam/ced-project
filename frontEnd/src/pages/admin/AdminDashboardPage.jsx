import React, { useState, useEffect } from 'react';
import api from '../../api/axiosConfig';
import { toast } from 'react-toastify';
import Spinner from '../../components/Spinner';
import DashboardCharts from '../../components/charts/DashboardCharts';
import './AdminDashboard.css';
import '../../components/charts/DashboardCharts.css';

const StatCard = ({ title, count }) => (
  <div className="stat-card">
    <div className="stat-count">{count}</div>
    <div className="stat-title">{title}</div>
  </div>
);

const IdeaDetailsOverlay = ({ idea, onClose, onUpdate, onViewProfile }) => {
  const [comment, setComment] = useState('');

  const handleCommentOnlySubmit = () => {
    if (!comment.trim()) {
      toast.error("Comment cannot be empty.");
      return;
    }
    // Call the update function without a status
    onUpdate('idea', idea._id, undefined, comment);
  };

  return (
    <div className="overlay" onClick={onClose}>
      <div className="overlay-content details-overlay" onClick={(e) => e.stopPropagation()}>
        <h2>{idea.ideaId}: {idea.projectTitle}</h2>
        <p><strong>Status:</strong> <span className={`status-badge status-${idea.status}`}>{idea.status}</span></p>
        <button className="btn-secondary" onClick={() => onViewProfile(idea.user._id)}>View Submitter Profile</button>
        <hr/>
        <p><strong>Description:</strong> {idea.description}</p>
        <p><strong>Support Needed:</strong> {idea.supportNeeded}</p>
        <p><strong>Category:</strong> {idea.category}{idea.category === 'Other' && ` (${idea.categoryOther})`}</p>
        <p><strong>TRL Level:</strong> {idea.trlLevel}</p>
        <p><strong>Woman Led:</strong> {idea.isWomanLed ? 'Yes' : 'No'}</p>
        <p><strong>Woman in Team:</strong> {idea.hasWomanInTeam ? 'Yes' : 'No'}</p>
        <p><strong>From Tier 2/3 City:</strong> {idea.isFromTier2or3 ? 'Yes' : 'No'}</p>
        {idea.productLink && <p><strong>Product Link:</strong> <a href={idea.productLink} target="_blank" rel="noopener noreferrer">View</a></p>}
        {idea.proposalFilePath && <p><strong>Proposal:</strong> <a href={`${import.meta.env.VITE_API_URL.replace('/api', '')}/${idea.proposalFilePath}`} target="_blank" rel="noopener noreferrer">Download</a></p>}
        <hr/>
        <div className="admin-actions">
          <h4>Admin Actions</h4>
          <textarea rows="3" placeholder="Add a new comment..." value={comment} onChange={(e) => setComment(e.target.value)}></textarea>
          
          {/* ===== MODIFICATION IS HERE ===== */}
          <button className="btn-secondary" onClick={handleCommentOnlySubmit}>Submit Comment</button>
          <button className="btn-primary" onClick={() => onUpdate('idea', idea._id, 'Approved', comment)}>Approve</button>
          <button className="btn-primary" style={{backgroundColor: 'var(--danger-color)'}} onClick={() => onUpdate('idea', idea._id, 'Rejected', comment)}>Reject</button>
          {/* =============================== */}

        </div>
      </div>
    </div>
  );
};


const UserProfileOverlay = ({ userId, onClose }) => {
  const [profile, setProfile] = useState(null);
  useEffect(() => {fetchData();}, []);

  return (
    <div className="overlay" onClick={onClose}>
      <div className="overlay-content" onClick={(e) => e.stopPropagation()}>
        {profile ? (
          <div>
            <h2>User Profile: {profile.userId}</h2>
            {profile.profilePicture && <img src={profile.profilePicture} alt="Profile" style={{width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover'}} />}
            <p><strong>Email:</strong> {profile.email}</p>
            <p><strong>Course:</strong> {profile.course}</p>
            <p><strong>College:</strong> {profile.collegeName}</p>
            {profile.hasCompany && profile.company && (
              <>
                <hr/>
                <h4>Company Info</h4>
                <p><strong>Name:</strong> {profile.company.name}</p>
                <p><strong>Type:</strong> {profile.company.type}</p>
              </>
            )}
            <button onClick={onClose} className="btn-secondary" style={{marginTop: '20px'}}>Close</button>
          </div>
        ) : <Spinner />}
      </div>
    </div>
  );
};

// Edit Event Overlay
const EditEventOverlay = ({ event, onClose, onSave, onDelete }) => {
  const [form, setForm] = useState({
    title: event.title || '',
    description: event.description || '',
    date: event.date ? event.date.substring(0,10) : '',
    time: event.time || '',
    location: event.location || '',
    externalLink: event.externalLink || '',
    eventType: event.eventType || 'Free',
    audience: event.audience || 'All',
    image: event.image || ''
  });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="overlay" onClick={onClose}>
      <div className="overlay-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-body">
          <h2>✏️ Edit Event</h2>
          <div className="form-row" style={{marginTop: '10px'}}>
            <div className="form-group">
              <label>Title</label>
              <input name="title" value={form.title} onChange={onChange} />
            </div>
            <div className="form-group">
              <label>Date</label>
              <input type="date" name="date" value={form.date} onChange={onChange} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Time</label>
              <input name="time" value={form.time} onChange={onChange} />
            </div>
            <div className="form-group">
              <label>Location</label>
              <input name="location" value={form.location} onChange={onChange} />
            </div>
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea name="description" rows="3" value={form.description} onChange={onChange}></textarea>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Event Type</label>
              <select name="eventType" value={form.eventType} onChange={onChange}>
                <option value="Free">Free</option>
                <option value="Paid">Paid</option>
              </select>
            </div>
            <div className="form-group">
              <label>Audience</label>
              <select name="audience" value={form.audience} onChange={onChange}>
                <option value="All">All</option>
                <option value="Students">Students</option>
                <option value="Faculty">Faculty</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>External Link</label>
            <input name="externalLink" value={form.externalLink} onChange={onChange} />
          </div>
          <div className="modal-actions">
            <button className="modal-btn modal-btn-secondary" onClick={onClose}>Close</button>
            <button className="modal-btn" style={{background: 'linear-gradient(135deg, #dc3545 0%, #e83e8c 100%)', color: '#fff'}} onClick={() => onDelete(event._id)}>Delete</button>
            <button className="modal-btn modal-btn-primary" onClick={() => onSave(event._id, form)}>Save</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const AdminDashboardPage = () => {
  const [ideas, setIdeas] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedIdea, setSelectedIdea] = useState(null);
  const [viewingProfileId, setViewingProfileId] = useState(null);
  const [lastIdeaCount, setLastIdeaCount] = useState(0);
  const [lastUpdateTime, setLastUpdateTime] = useState(null);
  const [events, setEvents] = useState([]);
  const [editingEvent, setEditingEvent] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [ideasRes, statsRes, eventsRes] = await Promise.all([
        api.get('/ideas'),
        api.get('/admin/stats'),
        api.get('/events'),
      ]);
      
      const newIdeas = ideasRes.data;
      const newStats = statsRes.data;
      const newEvents = eventsRes.data;
      
      // Check if new ideas were submitted
      if (lastIdeaCount > 0 && newIdeas.length > lastIdeaCount) {
        const newSubmissions = newIdeas.length - lastIdeaCount;
        toast.success(`🎉 ${newSubmissions} new idea(s) submitted! Check the list below.`);
      }
      
      setIdeas(newIdeas);
      setStats(newStats);
      setEvents(newEvents);
      setLastIdeaCount(newIdeas.length);
      setLastUpdateTime(new Date());
      
    } catch (error) { 
      toast.error('Failed to fetch dashboard data'); 
      console.error('Fetch error:', error);
    } 
    finally { setLoading(false); }
  };

  useEffect(() => { 
    fetchData(); 
    
    // Auto-refresh every 30 seconds to catch new submissions
    const interval = setInterval(fetchData, 30000);
    
    return () => clearInterval(interval);
  }, []);

  const handleUpdate = async (type, id, status, comment) => {
    const payload = {};
    if (status) {
      payload.status = status;
    }
    if (comment) {
      payload.comment = comment;
    }

    if (Object.keys(payload).length === 0) {
      toast.info("No action to perform.");
      return;
    }

    try {
      await api.put(`/ideas/${id}`, payload);
      toast.success(`Idea updated!`);
      // Only close the overlay if a final status is given
      if (status) {
        setSelectedIdea(null);
      }
      fetchData();
    } catch (error) { toast.error('Update failed'); }
  };

  const saveEvent = async (id, updates) => {
    if (!updates.title || !updates.title.trim()) {
      toast.error('Title is required');
      return;
    }
    if (!updates.date) {
      toast.error('Date is required');
      return;
    }
    if (!updates.time || !updates.time.trim()) {
      toast.error('Time is required');
      return;
    }
    if (!updates.location || !updates.location.trim()) {
      toast.error('Location is required');
      return;
    }
    
    const payload = { ...updates };
    if (payload.date) {
      try { payload.date = new Date(payload.date).toISOString(); } catch (_) {}
    }
    
    try {
      await api.put(`/events/${id}`, payload);
      toast.success('Event updated');
      setEditingEvent(null);
      fetchData();
    } catch (e) {
      toast.error(e.userMessage || 'Update failed');
    }
  };

  const deleteEvent = async (id) => {
    const ok = window.confirm('Delete this event? This cannot be undone.');
    if (!ok) return;
    try {
      await api.delete(`/events/${id}`);
      toast.success('Event deleted');
      setEditingEvent(null);
      fetchData();
    } catch (e) {
      toast.error(e.userMessage || 'Delete failed');
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="admin-dashboard">
      {selectedIdea && <IdeaDetailsOverlay idea={selectedIdea} onClose={() => setSelectedIdea(null)} onUpdate={handleUpdate} onViewProfile={(id) => setViewingProfileId(id)} />}
      {viewingProfileId && <UserProfileOverlay userId={viewingProfileId} onClose={() => setViewingProfileId(null)} />}
      
      <div className="dashboard-header">
        <div>
          <h1>🎯 Admin Dashboard</h1>
          {lastUpdateTime && (
            <p style={{margin: '5px 0 0 0', opacity: 0.9, fontSize: '0.9rem'}}>
              Last updated: {lastUpdateTime.toLocaleTimeString()}
            </p>
          )}
        </div>
        <button onClick={fetchData} className="btn btn-primary">
          🔄 Refresh Data
        </button>
      </div>
      {stats && (
        <>
          <h3>📊 Idea Submission Summary</h3>
          <div className="stats-container">
            <StatCard title="⏳ Pending" count={stats.ideas?.Pending || 0} />
            <StatCard title="✅ Approved" count={stats.ideas?.Approved || 0} />
            <StatCard title="❌ Rejected" count={stats.ideas?.Rejected || 0} />
          </div>
        </>
      )}
      
      {/* Events management */}
      <div className="card">
        <h2>📅 Events</h2>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Date</th>
              <th>Location</th>
              <th style={{width: '160px'}}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.map(ev => (
              <tr key={ev._id}>
                <td>{ev.title}</td>
                <td>{ev.date ? new Date(ev.date).toLocaleDateString() : '-'}</td>
                <td>{ev.location}</td>
                <td>
                  <div className="action-cell">
                    <button className="btn btn-secondary" onClick={() => setEditingEvent(ev)}>Edit</button>
                    <button className="btn btn-primary" style={{background: 'var(--danger-color)'}} onClick={() => deleteEvent(ev._id)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="card">
        <h2>💡 Idea Submissions</h2>
        <table className="admin-table">
          <thead>
            <tr>
              <th>🆔 Idea ID</th>
              <th>📝 Project Title</th>
              <th>👤 Submitted By</th>
              <th>📊 Status</th>
            </tr>
          </thead>
          <tbody>
            {ideas.map(idea => (
              <tr key={idea._id} onClick={() => setSelectedIdea(idea)} style={{cursor: 'pointer'}}>
                <td>{idea.ideaId}</td>
                <td>{idea.projectTitle}</td>
                <td>{idea.user?.userId || 'User Deleted'}</td>
                <td><span className={`status-badge status-${idea.status}`}>{idea.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Analytics Charts - Positioned below the idea submissions table */}
      {stats && (
        <DashboardCharts stats={stats} ideas={ideas} />
      )}

      {editingEvent && (
        <EditEventOverlay
          event={editingEvent}
          onClose={() => setEditingEvent(null)}
          onSave={saveEvent}
          onDelete={deleteEvent}
        />
      )}
    </div>
  );
};

export default AdminDashboardPage;