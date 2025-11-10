import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axiosConfig';
import { toast } from 'react-toastify';
import Spinner from '../../components/Spinner';
import './AdminDashboard.css';

const EventDetailsOverlay = ({ event, onClose, onUpdate, onDelete }) => {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="overlay-content details-overlay" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          {event.image && <img src={event.image} alt={event.title} className="modal-image" />}
          <button className="modal-close-btn" onClick={onClose}>✕</button>
        </div>
        
        <div className="modal-body">
          <h2>✨ {event.title}</h2>
          <p className="modal-description">{event.description}</p>
          
          <div className="event-details-grid">
            <div className="event-detail-item">
              <div className="event-detail-icon">📅</div>
              <div className="event-detail-content">
                <div className="event-detail-label">Date</div>
                <div className="event-detail-value">{new Date(event.date).toLocaleDateString()}</div>
              </div>
            </div>
            
            <div className="event-detail-item">
              <div className="event-detail-icon">🕒</div>
              <div className="event-detail-content">
                <div className="event-detail-label">Time</div>
                <div className="event-detail-value">{event.time}</div>
              </div>
            </div>
            
            <div className="event-detail-item">
              <div className="event-detail-icon">📍</div>
              <div className="event-detail-content">
                <div className="event-detail-label">Location</div>
                <div className="event-detail-value">{event.location}</div>
              </div>
            </div>
            
            <div className="event-detail-item">
              <div className="event-detail-icon">👥</div>
              <div className="event-detail-content">
                <div className="event-detail-label">Audience</div>
                <div className="event-detail-value">{event.audience}</div>
              </div>
            </div>
            
            <div className="event-detail-item">
              <div className="event-detail-icon">🎫</div>
              <div className="event-detail-content">
                <div className="event-detail-label">Type</div>
                <div className="event-detail-value">
                  <span className={`event-type-badge ${event.eventType === 'Free' ? 'event-type-free' : 'event-type-paid'}`}>
                    {event.eventType}
                  </span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="admin-actions">
            <h4>Admin Actions</h4>
            <div className="action-buttons">
              <button className="btn-primary" onClick={() => onUpdate(event)}>
                <span>✏️</span> Edit Event
              </button>
              <button className="btn-danger" onClick={() => onDelete(event._id)}>
                <span>🗑️</span> Delete Event
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ManageEventsPage = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const navigate = useNavigate();

  const fetchEvents = async () => {
    setLoading(true);
    try {
      // Remove the /api prefix since it's already in the baseURL
      const { data } = await api.get('/events');
      setEvents(data);
    } catch (error) {
      toast.error('Failed to fetch events');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleUpdate = (event) => {
    navigate(`/admin/edit-event/${event._id}`, { state: { event } });
  };

  const handleDelete = async (eventId) => {
    if (window.confirm('Are you sure you want to delete this event? This action cannot be undone.')) {
      try {
        // Remove the /api prefix since it's already in the baseURL
        const response = await api.delete(`/events/${eventId}`);
        if (response.status === 200) {
          toast.success('Event deleted successfully');
          setSelectedEvent(null);
          fetchEvents();
        } else {
          toast.error(`Failed to delete event: ${response.data.message || 'Unknown error'}`);
          console.error('Error response:', response);
        }
      } catch (error) {
        toast.error(`Failed to delete event: ${error.response?.data?.message || error.message}`);
        console.error('Delete error:', error);
      }
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="admin-dashboard">
      {selectedEvent && (
        <EventDetailsOverlay 
          event={selectedEvent} 
          onClose={() => setSelectedEvent(null)} 
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      )}
      
      <div className="dashboard-header">
        <div>
          <h1>🎉 Manage Events</h1>
        </div>
        <div className="header-actions">
          <button onClick={fetchEvents} className="btn btn-secondary">
            🔄 Refresh
          </button>
          <button onClick={() => navigate('/admin/add-event')} className="btn btn-primary">
            ➕ Add New Event
          </button>
        </div>
      </div>
      
      <div className="card">
        <h2>📅 Events List</h2>
        {events.length > 0 ? (
          <table className="admin-table">
            <thead>
              <tr>
                <th>📝 Title</th>
                <th>📅 Date</th>
                <th>📍 Location</th>
                <th>👥 Audience</th>
                <th>🎫 Type</th>
                <th>⚙️ Actions</th>
              </tr>
            </thead>
            <tbody>
              {events.map(event => (
                <tr key={event._id}>
                  <td>{event.title}</td>
                  <td>{new Date(event.date).toLocaleDateString()}</td>
                  <td>{event.location}</td>
                  <td>{event.audience}</td>
                  <td>
                    <span className={`event-type-badge ${event.eventType === 'Free' ? 'event-type-free' : 'event-type-paid'}`}>
                      {event.eventType}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="action-btn view-btn" onClick={() => setSelectedEvent(event)}>
                        👁️
                      </button>
                      <button className="action-btn edit-btn" onClick={() => handleUpdate(event)}>
                        ✏️
                      </button>
                      <button className="action-btn delete-btn" onClick={() => handleDelete(event._id)}>
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📅</div>
            <h3>No Events Found</h3>
            <p>Create your first event to get started</p>
            <button onClick={() => navigate('/admin/add-event')} className="btn btn-primary">
              ➕ Add New Event
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageEventsPage;