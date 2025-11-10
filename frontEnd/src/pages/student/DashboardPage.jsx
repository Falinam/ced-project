import React, { useState, useEffect } from 'react';
import api from '../../api/axiosConfig';
import { toast } from 'react-toastify';
import Spinner from '../../components/Spinner';

const EventOverlay = ({ event, onClose }) => (
  <div className="overlay" onClick={onClose}>
    <div className="overlay-content" onClick={(e) => e.stopPropagation()}>
      <div className="modal-header">
        {event.image && <img src={event.image} alt={event.title} />}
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
        
        <div className="modal-actions">
          <button className="modal-btn modal-btn-secondary" onClick={onClose}>
            <span>🚪</span> Close
          </button>
          {event.externalLink && (
            <a 
              href={event.externalLink} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="modal-btn modal-btn-primary"
            >
              <span>🌐</span> Visit Official Website
            </a>
          )}
        </div>
      </div>
    </div>
  </div>
);

const DashboardPage = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const { data } = await api.get('/events');
        setEvents(data);
      } catch (error) {
        toast.error('Failed to fetch events');
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  if (loading) return <Spinner />;

  return (
    <div>
      {selectedEvent && <EventOverlay event={selectedEvent} onClose={() => setSelectedEvent(null)} />}
      
      <div className="dashboard-header">
        <h1 className="events-title">🎉 Upcoming Events</h1>
        <p className="dashboard-subtitle">Discover amazing opportunities and connect with your community</p>
      </div>
      
      <div className="events-grid">
        {events.length > 0 ? (
          events.map(event => (
            <div key={event._id} className="event-card">
              {event.image && <img src={event.image} alt={event.title} className="event-card-image" />}
              <div className="event-card-content">
                <h3>✨ {event.title}</h3>
                <p><strong>📅 Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
                <p><strong>📍 Location:</strong> {event.location}</p>
                <button className="btn" onClick={() => setSelectedEvent(event)}>
                  🚀 Know More
                </button>
              </div>
            </div>
          ))
        ) : (
          <div style={{ 
            gridColumn: '1 / -1', 
            textAlign: 'center', 
            padding: '60px 20px',
            background: 'rgba(255,255,255,0.8)',
            borderRadius: '20px',
            margin: '20px 0'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '20px' }}>📅</div>
            <h3 style={{ color: '#666', marginBottom: '10px' }}>No Events Available</h3>
            <p style={{ color: '#999' }}>Check back later for exciting upcoming events!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;