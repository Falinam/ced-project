import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axiosConfig';
import { toast } from 'react-toastify';
import './AddEventPage.css';

const AddEventPage = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    externalLink: '',
    eventType: 'Free',
    audience: 'All',
    image: '', // Will hold Base64 string
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const onChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) { // 2MB limit
        toast.error("Image size should not exceed 2MB");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) newErrors.title = 'Event title is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.time.trim()) newErrors.time = 'Time is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    setLoading(true);
    try {
      await api.post('/events', formData);
      toast.success('🎉 Event created successfully!');
      navigate('/admin/dashboard');
    } catch (error) {
      toast.error('Failed to create event');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-event-page">
      <div className="event-form-container">
        <div className="event-header">
          <span className="event-header-icon">🎉</span>
          <h1>Create a New Event</h1>
          <p className="event-subtitle">
            Design and launch amazing events that will inspire and engage your community
          </p>
        </div>
        
        <div className="event-form-card">
          <form onSubmit={onSubmit} className="event-form">
            {/* Basic Information Section */}
            <div className="form-section">
              <div className="section-header">
                <span className="section-icon">📝</span>
                <h3>Basic Information</h3>
              </div>
              
              <div className="form-group">
                <label>
                  <span className="label-icon">🏷️</span>
                  Event Title
                </label>
                <input 
                  type="text" 
                  name="title" 
                  value={formData.title} 
                  onChange={onChange} 
                  placeholder="Enter an engaging event title..."
                  className={errors.title ? 'error' : ''}
                  required 
                />
                {errors.title && (
                  <div className="error-message">
                    <span>⚠️</span> {errors.title}
                  </div>
                )}
              </div>
              
              <div className="form-group">
                <label>
                  <span className="label-icon">📄</span>
                  Description
                </label>
                <textarea 
                  name="description" 
                  value={formData.description} 
                  onChange={onChange} 
                  placeholder="Describe your event in detail..."
                  rows="5"
                  className={errors.description ? 'error' : ''}
                  required
                ></textarea>
                {errors.description && (
                  <div className="error-message">
                    <span>⚠️</span> {errors.description}
                  </div>
                )}
              </div>
            </div>

            {/* Visual Section */}
            <div className="form-section">
              <div className="section-header">
                <span className="section-icon">🖼️</span>
                <h3>Visual Content</h3>
              </div>
              
              <div className="file-upload-container">
                <label>
                  <span className="label-icon">📸</span>
                  Event Image
                </label>
                <div className="file-upload-area">
                  <input 
                    type="file" 
                    name="image" 
                    accept="image/*" 
                    onChange={handleFileChange}
                    className="file-input"
                    id="image-upload"
                  />
                  <label htmlFor="image-upload" className="file-upload-label">
                    <span className="upload-icon">📁</span>
                    <div className="upload-text">
                      <div className="upload-title">Choose Event Image</div>
                      <div className="upload-subtitle">Click to browse or drag & drop (Max 2MB)</div>
                    </div>
                  </label>
                  {formData.image && (
                    <div className="file-selected">
                      <span className="file-name">✅ Image selected</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Schedule Section */}
            <div className="form-section">
              <div className="section-header">
                <span className="section-icon">📅</span>
                <h3>Schedule & Location</h3>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>
                    <span className="label-icon">📆</span>
                    Date
                  </label>
                  <input 
                    type="date" 
                    name="date" 
                    value={formData.date} 
                    onChange={onChange} 
                    className={errors.date ? 'error' : ''}
                    required 
                  />
                  {errors.date && (
                    <div className="error-message">
                      <span>⚠️</span> {errors.date}
                    </div>
                  )}
                </div>
                
                <div className="form-group">
                  <label>
                    <span className="label-icon">🕒</span>
                    Time
                  </label>
                  <input 
                    type="text" 
                    name="time" 
                    value={formData.time} 
                    onChange={onChange} 
                    placeholder="e.g., 10:00 AM - 4:00 PM"
                    className={errors.time ? 'error' : ''}
                    required 
                  />
                  {errors.time && (
                    <div className="error-message">
                      <span>⚠️</span> {errors.time}
                    </div>
                  )}
                </div>
              </div>
              
              <div className="form-group">
                <label>
                  <span className="label-icon">📍</span>
                  Location
                </label>
                <input 
                  type="text" 
                  name="location" 
                  value={formData.location} 
                  onChange={onChange} 
                  placeholder="Enter event location..."
                  className={errors.location ? 'error' : ''}
                  required 
                />
                {errors.location && (
                  <div className="error-message">
                    <span>⚠️</span> {errors.location}
                  </div>
                )}
              </div>
            </div>

            {/* Event Details Section */}
            <div className="form-section">
              <div className="section-header">
                <span className="section-icon">⚙️</span>
                <h3>Event Details</h3>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>
                    <span className="label-icon">🎫</span>
                    Event Type
                  </label>
                  <select name="eventType" value={formData.eventType} onChange={onChange} required>
                    <option value="Free">🆓 Free Event</option>
                    <option value="Paid">💰 Paid Event</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>
                    <span className="label-icon">👥</span>
                    Target Audience
                  </label>
                  <select name="audience" value={formData.audience} onChange={onChange} required>
                    <option value="All">🌍 All Audiences</option>
                    <option value="Students">🎓 Students</option>
                    <option value="Faculty">👨‍🏫 Faculty</option>
                    <option value="Research Scholars">🔬 Research Scholars</option>
                  </select>
                </div>
              </div>
              
              <div className="form-group">
                <label>
                  <span className="label-icon">🔗</span>
                  Official Website Link (Optional)
                </label>
                <input 
                  type="url" 
                  name="externalLink" 
                  value={formData.externalLink} 
                  onChange={onChange} 
                  placeholder="https://example.com"
                />
              </div>
            </div>

            <div className="submit-section">
              <button 
                type="submit" 
                className={`submit-button ${loading ? 'loading' : ''}`}
                disabled={loading}
              >
                {!loading && <span className="submit-icon">🚀</span>}
                {loading ? 'Creating Event...' : 'Create Event'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddEventPage;